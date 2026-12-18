"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/for-owners", "For Owners"],
  ["/destinations", "Destinations"],
  ["/clients", "Clients"],
  ["/guides/wayanad-resort-marketing", "Insights"],
  ["/about", "About"],
  ["/careers", "Careers"],
];

export function Header() {
  const path = usePathname();
  const home = path === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  const returningHome = useRef(false);

  function goHome() {
    setOpen(false);
    if (home) window.scrollTo({ top: 0, behavior: "instant" });
    else returningHome.current = true;
  }

  // Reset after the new page mounts, without changing back/forward or anchor navigation.
  useLayoutEffect(() => {
    if (home && returningHome.current) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    returningHome.current = false;
  }, [home, path]);

  useEffect(() => {
    function mark() {
      setScrolled(window.scrollY > 18);
    }
    function close() {
      setOpen(false);
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (open && e.key === "Escape") {
        close();
        toggle.current?.focus();
      }
    }
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", close);
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", close);
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  return (
    <header
      ref={header}
      id="header"
      className={[
        home ? "" : "inside",
        scrolled ? "scrolled" : "",
        open ? "open" : "",
      ].join(" ")}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap header-inner">
        <Link
          className="brand"
          href="/"
          scroll={false}
          onNavigate={goHome}
          aria-label="RevCraft Hospitality home"
        >
          <svg aria-hidden="true">
            <use href="#logo" />
          </svg>
          <span>
            RevCraft<small>Hospitality</small>
          </span>
        </Link>
        <nav aria-label="Main" id="nav">
          {navigation.map(([href, label]) => {
            const active =
              path === href ||
              path.startsWith(href + "/") ||
              (href === "/services" && path === "/ai-review-management");
            return (
              <Link
                key={href}
                href={href}
                scroll={href !== "/"}
                onNavigate={href === "/" ? goHome : undefined}
                className={active ? "active" : undefined}
                aria-current={path === href ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-actions">
          <Link
            className="button outline contact"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            <svg aria-hidden="true">
              <use href="#phone" />
            </svg>
            Get in touch
          </Link>
          <button
            ref={toggle}
            id="toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
