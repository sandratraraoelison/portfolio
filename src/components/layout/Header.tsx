/**
 * Composant Header avec navigation
 */

import { useEffect, useRef, useState } from "react";
import { useTranslation } from "../../hooks/useTranslation";
import { ThemeToggle } from "../common/ThemeToggle";
import { LanguageSwitcher } from "../common/LanguageSwitcher";
import styles from "./Header.module.css";

export const Header = () => {
  const t = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const navItems = [
    { label: t.nav.about, href: "#about" },
    { label: t.nav.skills, href: "#skills" },
    { label: t.nav.projects, href: "#projects" },
    { label: t.nav.experience, href: "#experience" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} aria-label={t.nav.home}>
          <span className={styles.logoText}>S.</span>
        </a>

        <button
          ref={menuButtonRef}
          className={styles.mobileMenuButton}
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          <span className={styles.menuIcon} />
        </button>

        <div className={`${styles.navPanel} ${menuOpen ? styles.open : ""}`}>
        <nav id="portfolio-navigation" className={styles.nav}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        </div>

        <div className={styles.actions}>
          <ThemeToggle />
          <LanguageSwitcher />
          <a href="#contact" className={styles.contactBtn}>
            {t.nav.contact}
          </a>
        </div>
      </div>
    </header>
  );
};
