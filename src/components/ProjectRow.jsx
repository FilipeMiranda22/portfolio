/* eslint-disable react/prop-types */
import { useCallback, useEffect, useRef, useState } from "react";
import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const ProjectRow = ({ group, delay = 0 }) => {
  const { id, title, subtitle, icon, items } = group;
  const titleId = `projects-${id}-title`;
  const viewportRef = useRef(null);
  const rafRef = useRef(null);
  const suppressClickRef = useRef(false);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const [nav, setNav] = useState({
    scrollable: false,
    canPrev: false,
    canNext: false,
  });

  const getMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return null;

    const card = viewport.querySelector(".project_card");
    if (!card) return null;

    const gap = parseFloat(getComputedStyle(viewport).columnGap) || 22;
    const step = card.getBoundingClientRect().width + gap;
    if (!step) return null;

    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const maxIndex = Math.ceil(maxScroll / step);

    return { viewport, step, maxScroll, maxIndex };
  }, []);

  const updateNav = useCallback(() => {
    const metrics = getMetrics();
    if (!metrics) return;

    const { viewport, maxScroll } = metrics;
    const next = {
      scrollable: maxScroll > 4,
      canPrev: viewport.scrollLeft > 4,
      canNext: viewport.scrollLeft < maxScroll - 4,
    };

    setNav((prev) =>
      prev.scrollable === next.scrollable &&
      prev.canPrev === next.canPrev &&
      prev.canNext === next.canNext
        ? prev
        : next
    );
  }, [getMetrics]);

  useEffect(() => {
    updateNav();

    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(updateNav);
    observer.observe(viewport);
    window.addEventListener("resize", updateNav);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateNav);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateNav]);

  const handleScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateNav();
    });
  };

  const scrollToTarget = useCallback((left) => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.scrollTo({
      left,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);

  const scrollToIndex = useCallback(
    (index) => {
      const metrics = getMetrics();
      if (!metrics) return;

      const targetIndex = clamp(index, 0, metrics.maxIndex);
      scrollToTarget(Math.min(metrics.maxScroll, targetIndex * metrics.step));
    },
    [getMetrics, scrollToTarget]
  );

  const moveBy = useCallback(
    (direction) => {
      const metrics = getMetrics();
      if (!metrics) return;

      const currentIndex = clamp(
        Math.round(metrics.viewport.scrollLeft / metrics.step),
        0,
        metrics.maxIndex
      );
      const targetIndex = clamp(
        currentIndex + direction,
        0,
        metrics.maxIndex
      );

      if (targetIndex === currentIndex) return;
      scrollToIndex(targetIndex);
    },
    [getMetrics, scrollToIndex]
  );

  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveBy(1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveBy(-1);
    }

    if (event.key === "Home" || event.key === "End") {
      const metrics = getMetrics();
      if (!metrics) return;
      event.preventDefault();
      scrollToIndex(event.key === "Home" ? 0 : metrics.maxIndex);
    }
  };

  const handleClickCapture = (event) => {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const handlePointerDown = (event) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (
      event.target instanceof Element &&
      event.target.closest("a, button, input, textarea, select")
    ) {
      return;
    }

    const viewport = viewportRef.current;
    if (!viewport) return;

    const metrics = getMetrics();
    if (!metrics || metrics.maxScroll <= 4) return;

    const now = performance.now();
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      lastX: event.clientX,
      lastTime: now,
      velocity: 0,
    };

    viewport.style.scrollSnapType = "none";
    viewport.style.scrollBehavior = "auto";
    viewport.classList.add("is-dragging");

    try {
      viewport.setPointerCapture?.(event.pointerId);
    } catch {
      // Pointer capture pode falhar em eventos sintéticos.
    }
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    const now = performance.now();
    const elapsed = now - drag.lastTime;
    const instantVelocity = (drag.lastX - event.clientX) / Math.max(1, elapsed);

    if (elapsed < 120) {
      drag.velocity = drag.velocity * 0.6 + instantVelocity * 0.4;
    } else {
      drag.velocity = 0;
    }

    drag.lastX = event.clientX;
    drag.lastTime = now;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 4) drag.moved = true;
    viewport.scrollLeft = drag.startScroll - delta;
  };

  const finishDrag = (event) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    drag.active = false;

    const viewport = viewportRef.current;
    if (!viewport) return;

    viewport.classList.remove("is-dragging");

    if (
      event?.pointerId != null &&
      viewport.hasPointerCapture?.(event.pointerId)
    ) {
      viewport.releasePointerCapture(event.pointerId);
    }

    viewport.style.scrollSnapType = "";
    viewport.style.scrollBehavior = "";

    if (!drag.moved) return;

    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);

    const metrics = getMetrics();
    if (!metrics) return;

    const now = performance.now();
    const totalDelta = drag.startX - (event?.clientX ?? drag.lastX);
    const recentVelocity = now - drag.lastTime > 120 ? 0 : drag.velocity;
    const distanceThreshold = Math.min(
      90,
      Math.max(28, metrics.step * 0.06)
    );
    const velocityThreshold = 0.45;
    const isCancelled = event?.type === "pointercancel";

    const wantsNext =
      !isCancelled &&
      (totalDelta > distanceThreshold || recentVelocity > velocityThreshold);
    const wantsPrev =
      !isCancelled &&
      (totalDelta < -distanceThreshold || recentVelocity < -velocityThreshold);

    const baseIndex = clamp(
      Math.round(drag.startScroll / metrics.step),
      0,
      metrics.maxIndex
    );

    let targetIndex = baseIndex;

    if (wantsNext) {
      targetIndex = Math.min(metrics.maxIndex, baseIndex + 1);
    } else if (wantsPrev) {
      targetIndex = Math.max(0, baseIndex - 1);
    }

    scrollToTarget(Math.min(metrics.maxScroll, targetIndex * metrics.step));
  };

  return (
    <Reveal className="projects_group" amount={0.12} delay={delay} y={0}>
      <div className="projects_group-header">
        <div className="projects_group-heading">
          <span className="projects_group-icon" aria-hidden="true">
            {icon}
          </span>
          <div className="projects_group-text">
            <div className="projects_group-title-row">
              <h3 className="projects_group-title" id={titleId}>
                {title}
              </h3>
              <span className="sr-only">
                {items.length === 1
                  ? "1 projeto"
                  : `${items.length} projetos`}
              </span>
              <span className="projects_group-count" aria-hidden="true">
                {String(items.length).padStart(2, "0")}
              </span>
            </div>
            <p className="projects_group-subtitle">{subtitle}</p>
          </div>
        </div>

        {nav.scrollable && (
          <div className="projects_group-controls">
            <button
              type="button"
              className="projects_group-button"
              onClick={() => moveBy(-1)}
              disabled={!nav.canPrev}
              aria-label={`Projetos anteriores de ${title}`}
            >
              <BiLeftArrowAlt aria-hidden="true" />
            </button>
            <button
              type="button"
              className="projects_group-button"
              onClick={() => moveBy(1)}
              disabled={!nav.canNext}
              aria-label={`Próximos projetos de ${title}`}
            >
              <BiRightArrowAlt aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={viewportRef}
        className={`projects_viewport${
          nav.canPrev ? " has-prev" : ""
        }${nav.canNext ? " has-next" : ""}`}
        role="region"
        aria-roledescription="lista horizontal"
        aria-labelledby={titleId}
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onClickCapture={handleClickCapture}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        {items.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </Reveal>
  );
};

export default ProjectRow;
