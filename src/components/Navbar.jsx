import { useEffect, useRef, useState } from "react";
import { links } from "../data";
import "./Navbar.css";

const getIsDesktop = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(min-width: 1360px)").matches;

const Navbar = () => {
  const [isActive, setIsActive] = useState("#home");
  const [showMenu, setShowMenu] = useState(false);
  const [isDesktop, setIsDesktop] = useState(getIsDesktop);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const restoreFocusRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1360px)");
    const handleChange = (event) => {
      setIsDesktop(event.matches);
      if (event.matches) setShowMenu(false);
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    menu.inert = !isDesktop && !showMenu;
  }, [isDesktop, showMenu]);

  useEffect(() => {
    if (!showMenu) return;

    const menu = menuRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      menu?.querySelector("a")?.focus();
    }, 60);

    const handleMenuKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreFocusRef.current = true;
        setShowMenu(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = [
        ...(menu?.querySelectorAll("a[href], button:not(:disabled)") || []),
        toggleRef.current,
      ].filter(Boolean);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleMenuKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleMenuKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [showMenu]);

  useEffect(() => {
    if (showMenu || isDesktop || !restoreFocusRef.current) return;
    restoreFocusRef.current = false;
    toggleRef.current?.focus();
  }, [showMenu, isDesktop]);

  const toggleMenu = () => {
    restoreFocusRef.current = false;
    setShowMenu((prev) => !prev);
  };

  const closeMenu = () => {
    restoreFocusRef.current = false;
    setShowMenu(false);
  };

  useEffect(() => {
    const sections = links
      .map(({ path }) => ({
        path,
        element: document.getElementById(path.slice(1)),
      }))
      .filter(({ element }) => element);

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const marker = window.innerHeight * 0.35;
      let currentPath = "";
      let currentTop = -Infinity;

      for (const { path, element } of sections) {
        const rect = element.getBoundingClientRect();
        if (
          rect.top <= marker &&
          rect.bottom >= marker &&
          rect.top >= currentTop
        ) {
          currentPath = path;
          currentTop = rect.top;
        }
      }

      setIsActive((prev) => (prev === currentPath ? prev : currentPath));
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <nav className="nav" aria-label="Navegação principal">
      <div
        ref={menuRef}
        id="main-navigation"
        className={`${showMenu ? "nav_menu show-menu" : "nav_menu"}`}
        aria-hidden={!isDesktop && !showMenu ? "true" : undefined}
      >
        <ul className="nav_list">
          {links.map(({ name, icon, path }, index) => (
            <li className="nav_item" key={index}>
              <a
                href={path}
                className={
                  isActive === path ? "nav_link active-nav" : "nav_link"
                }
                aria-current={isActive === path ? "location" : undefined}
                onClick={closeMenu}
              >
                {icon}
                <span className="nav_name">{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        ref={toggleRef}
        type="button"
        className={`${showMenu ? "nav_toggle animate-toggle" : "nav_toggle"}`}
        onClick={toggleMenu}
        aria-label={showMenu ? "Fechar menu" : "Abrir menu"}
        aria-expanded={showMenu}
        aria-controls="main-navigation"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </button>
    </nav>
  );
};

export default Navbar;
