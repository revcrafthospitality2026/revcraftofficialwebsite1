"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT } from "@/lib/constants";

const homepage = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/for-owners", "For Owners"],
  ["/destinations", "Locations"],
  ["/clients", "Our clients"],
  ["/about", "About us"],
  ["/careers", "Careers"],
  ["/contact", "Contact"],
];
const inside = [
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
  const home = path === "/" || path === "/for-owners";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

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
          onClick={() => setOpen(false)}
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
          {(home ? homepage : inside).map(([href, label]) => {
            const active =
              path === href ||
              path.startsWith(href + "/") ||
              (href === "/services" && path === "/ai-review-management");
            return (
              <Link
                key={href}
                href={href}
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
          {home ? (
            <a
              className="button outline contact direct-call"
              href={CONTACT.phoneTel}
              aria-label={"Call RevCraft on " + CONTACT.phoneDisplay}
            >
              <svg aria-hidden="true">
                <use href="#phone" />
              </svg>
              <span>{CONTACT.phoneDisplay}</span>
              <span>Call us</span>
            </a>
          ) : (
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
          )}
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
