"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@/lib/gsap";
import { site, navItems } from "@/content/site";
import { DownloadIcon, LeafMark, MenuIcon, CloseIcon } from "@/components/ui/Icons";
import { AtmosphereSwitcher, MobileAtmosphere } from "@/components/AtmosphereSwitcher";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useGSAP(
    () => {
      const header = headerRef.current;
      if (!header) return;
      const syncScrolled = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 48);
      };
      syncScrolled();
      window.addEventListener("scroll", syncScrolled, { passive: true });
      window.addEventListener("resize", syncScrolled);
      return () => {
        window.removeEventListener("scroll", syncScrolled);
        window.removeEventListener("resize", syncScrolled);
      };
    },
    { scope: headerRef },
  );

  useEffect(() => {
    if (!open) return;

    const menu = menuRef.current;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      const focusable = menuRef.current?.querySelector<HTMLElement>("a, button");
      focusable?.focus({ preventScroll: true });
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const items = Array.from(menu.querySelectorAll<HTMLElement>("a, button")).filter(
        (element) => element.offsetParent !== null,
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 1025px)");
    const onBreakpoint = () => {
      if (desktopQuery.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onBreakpoint);

    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header ref={headerRef} className="site-header">
        <div className="site-header__inner">
          <a className="brand" href="#top" aria-label="Fieldwork — Ye Htet San, back to top">
            <LeafMark className="brand__mark" />
            <span className="brand__text">
              <span className="brand__name">Fieldwork</span>
              <span className="brand__sub">Ye Htet San</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <AtmosphereSwitcher />
            <a className="header-cta" href="#contact">
              Let&apos;s talk
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span>{open ? "Close" : "Menu"}</span>
              {open ? <CloseIcon width={20} height={20} /> : <MenuIcon width={20} height={20} />}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        className="mobile-menu"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
      >
        <div className="mobile-menu__paper">
          <div className="mobile-menu__top">
            <span className="mobile-menu__label">Where to?</span>
            <button type="button" className="mobile-menu__close" onClick={closeMenu} aria-label="Close menu">
              <CloseIcon />
            </button>
          </div>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="mobile-menu__link">
                <span className="mobile-menu__index">{String(index + 1).padStart(2, "0")}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
          <MobileAtmosphere />
          <div className="mobile-menu__footer">
            <p>{site.availability}</p>
            <a href={site.cv} className="button button--primary" download>
              <DownloadIcon width={18} height={18} />
              Download CV
            </a>
            <div className="mobile-menu__contact">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.location}</span>
            </div>
          </div>
          <LeafMark className="mobile-menu__mark" />
        </div>
      </div>
    </>
  );
}
