import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { certifieds } from "../data";
import { BiLeftArrowAlt, BiRightArrowAlt } from "react-icons/bi";
import "./CertifiedItem.css";

const pad = (value) => String(value).padStart(2, "0");

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const CertifiedItem = () => {
  const viewportRef = useRef(null);
  const rafRef = useRef(null);
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });

  const [visible, setVisible] = useState({
    start: 1,
    end: 1,
    perView: 1,
  });
  const [announcedMessage, setAnnouncedMessage] = useState("");

  useEffect(() => {
    const timeout = setTimeout(() => {
      const item = certifieds[visible.start - 1];
      if (item) {
        setAnnouncedMessage(
          `Certificado ${pad(visible.start)} de ${pad(certifieds.length)}: ${item.title}`
        );
      }
    }, 200);

    return () => clearTimeout(timeout);
  }, [visible.start]);

  const getMetrics = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return null;

    const slide = viewport.querySelector(".certifieds_slide");
    if (!slide) return null;

    const gap = parseFloat(getComputedStyle(viewport).columnGap) || 24;
    const slideWidth = slide.getBoundingClientRect().width;
    const step = slideWidth + gap;
    if (!step) return null;

    const perView = Math.max(
      1,
      Math.round((viewport.clientWidth + gap) / step)
    );
    const maxFirstIndex = Math.max(0, certifieds.length - perView);
    const firstIndex = Math.min(
      maxFirstIndex,
      Math.max(0, Math.round(viewport.scrollLeft / step))
    );
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);

    return {
      viewport,
      step,
      perView,
      firstIndex,
      maxFirstIndex,
      maxScroll,
    };
  }, []);

  const updateIndicator = useCallback(() => {
    const metrics = getMetrics();
    if (!metrics) return;

    const { perView, firstIndex } = metrics;
    const start = firstIndex + 1;
    const end = Math.min(certifieds.length, start + perView - 1);

    setVisible((prev) =>
      prev.start === start && prev.end === end && prev.perView === perView
        ? prev
        : { start, end, perView }
    );
  }, [getMetrics]);

  useEffect(() => {
    updateIndicator();

    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(updateIndicator);
    observer.observe(viewport);
    window.addEventListener("resize", updateIndicator);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateIndicator);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateIndicator]);

  const handleScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      updateIndicator();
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

      const targetIndex = Math.min(
        metrics.maxFirstIndex,
        Math.max(0, index)
      );
      const targetLeft = Math.min(
        metrics.maxScroll,
        targetIndex * metrics.step
      );

      scrollToTarget(targetLeft);
    },
    [getMetrics, scrollToTarget]
  );

  const nextSlide = () => {
    const metrics = getMetrics();
    if (!metrics) return;

    const { firstIndex, perView, maxFirstIndex } = metrics;
    if (firstIndex >= maxFirstIndex) {
      scrollToIndex(0);
      return;
    }

    scrollToIndex(Math.min(maxFirstIndex, firstIndex + perView));
  };

  const prevSlide = () => {
    const metrics = getMetrics();
    if (!metrics) return;

    const { firstIndex, perView, maxFirstIndex } = metrics;
    if (firstIndex <= 0) {
      scrollToIndex(maxFirstIndex);
      return;
    }

    scrollToIndex(Math.max(0, firstIndex - perView));
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nextSlide();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prevSlide();
    }

    if (event.key === "Home" || event.key === "End") {
      const metrics = getMetrics();
      if (!metrics) return;
      event.preventDefault();
      scrollToIndex(event.key === "Home" ? 0 : metrics.maxFirstIndex);
    }
  };

  const handlePointerDown = (event) => {
    if (!event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    const metrics = getMetrics();
    if (!metrics || metrics.maxScroll <= 0) return;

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

    const baseIndex = Math.min(
      metrics.maxFirstIndex,
      Math.max(0, Math.round(drag.startScroll / metrics.step))
    );

    let targetIndex = baseIndex;

    if (wantsNext) {
      targetIndex =
        baseIndex >= metrics.maxFirstIndex ? 0 : baseIndex + 1;
    } else if (wantsPrev) {
      targetIndex =
        baseIndex <= 0 ? metrics.maxFirstIndex : baseIndex - 1;
    }

    scrollToTarget(Math.min(metrics.maxScroll, targetIndex * metrics.step));
  };

  const counterLabel =
    visible.perView > 1 && visible.start !== visible.end
      ? `${pad(visible.start)}–${pad(visible.end)} / ${pad(certifieds.length)}`
      : `${pad(visible.start)} / ${pad(certifieds.length)}`;

  return (
    <motion.div
      className="certifieds_carousel"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        ref={viewportRef}
        className="certifieds_viewport"
        role="region"
        aria-roledescription="carrossel"
        aria-labelledby="certificates-title"
        tabIndex={0}
        onScroll={handleScroll}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        {certifieds.map(({ id, title, img }, index) => (
          <article
            key={id}
            className="certifieds_slide"
            aria-roledescription="slide"
            aria-label={`${index + 1} de ${certifieds.length}: ${title}`}
            aria-hidden={index + 1 !== visible.start ? "true" : undefined}
          >
            <div className="certifieds_media">
              <motion.img
                src={img}
                alt={`Certificado ${title}`}
                draggable={false}
                loading="lazy"
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
              <span className="certifieds_number" aria-hidden="true">
                {pad(index + 1)}
              </span>
            </div>
            <div className="certifieds_body">
              <span className="certifieds_kicker">Certificado</span>
              <h3 className="certifieds_title">{title}</h3>
            </div>
          </article>
        ))}
      </div>

      <div className="certifieds_controls">
        <div
          className="certifieds_progress"
          role="group"
          aria-label="Ir para um certificado"
        >
          {certifieds.map((item, index) => {
            const position = index + 1;
            const isActive = position === visible.start;
            const isPassed = position <= visible.end;

            return (
              <button
                key={item.id}
                type="button"
                className={`certifieds_progress-step${
                  isActive ? " is-active" : ""
                }${isPassed ? " is-passed" : ""}${
                  index < 3
                    ? " tooltip-start"
                    : index > certifieds.length - 4
                    ? " tooltip-end"
                    : ""
                }`}
                onClick={() => scrollToIndex(index)}
                aria-label={`Ir para o certificado ${pad(position)}: ${item.title}`}
                aria-current={isActive ? "true" : undefined}
              >
                <span className="certifieds_progress-tooltip" aria-hidden="true">
                  <span className="certifieds_progress-tooltip-index">
                    {pad(position)}
                  </span>
                  <span className="certifieds_progress-tooltip-title">
                    {item.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <span className="certifieds_counter" aria-hidden="true">
          {counterLabel}
        </span>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announcedMessage}
        </p>

        <div className="certifieds_buttons">
          <button
            type="button"
            className="certifieds_button"
            onClick={prevSlide}
            aria-label="Certificado anterior"
          >
            <BiLeftArrowAlt aria-hidden="true" />
          </button>
          <button
            type="button"
            className="certifieds_button"
            onClick={nextSlide}
            aria-label="Próximo certificado"
          >
            <BiRightArrowAlt aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CertifiedItem;
