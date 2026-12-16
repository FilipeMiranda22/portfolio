import { useEffect, useState } from "react";
import { links } from "../data";
import "./Navbar.css";

const Navbar = () => {
  const [isActive, setIsActive] = useState("#home");
  const [showMenu, setShowMenu] = useState(false);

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
        id="main-navigation"
        className={`${showMenu ? "nav_menu show-menu" : "nav_menu"}`}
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
                onClick={() => setShowMenu(false)}
              >
                {icon}
                <h3 className="nav_name">{name}</h3>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className={`${showMenu ? "nav_toggle animate-toggle" : "nav_toggle"}`}
        onClick={() => setShowMenu(!showMenu)}
        aria-label={showMenu ? "Fechar menu" : "Abrir menu"}
        aria-expanded={showMenu}
        aria-controls="main-navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
};

export default Navbar;
