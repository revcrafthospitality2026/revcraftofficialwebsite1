"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { openArunChat } from "@/lib/chatBus";

const navigation = [
  { href: "/", label: "Home" },
  ...NAV_LINKS.filter(link => link.href !== "/contact"),
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open
          ? "bg-pine/95 backdrop-blur-sm shadow-[0_1px_0_0_rgba(198,161,91,0.25)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto max-w-7xl px-5 sm:px-8 h-18 flex items-center justify-between"
        style={{ height: "4.5rem" }}
      >
        <Link
          href="/"
          className="font-display text-lg sm:text-xl tracking-tight text-mist"
          onClick={() => setOpen(false)}
        >
          {BRAND.name}
        </Link>

        <div className="hidden xl:flex items-center gap-5">
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.95rem] text-ivory/85 hover:text-gold-light transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={openArunChat}
            className="rounded-full border border-gold-dim/60 bg-gold/90 px-5 py-2.5 text-sm font-medium text-pine hover:bg-gold-light transition-colors"
          >
            Talk to Arun
          </button>
        </div>

        <button
          type="button"
          className="xl:hidden text-ivory p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="xl:hidden bg-pine border-t border-line-dark px-5 pb-8 pt-2 flex flex-col gap-1"
        >
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-3.5 text-ivory/90 text-base border-b border-line-dark/60 last:border-none"
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              openArunChat();
            }}
            className="mt-5 rounded-full bg-gold px-5 py-3 text-center text-sm font-medium text-pine"
          >
            Talk to Arun
          </button>
        </div>
      )}
    </header>
  );
}
