"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import styles from "./LeadPopup.module.css";

const preference = "revcraft:callback:hidden";
let closedInTab = false;

function dismissed() {
  try {
    return (
      closedInTab ||
      localStorage.getItem(preference) === "yes" ||
      sessionStorage.getItem(preference) === "yes"
    );
  } catch {
    return closedInTab;
  }
}

function dismiss(permanent: boolean) {
  closedInTab = true;
  try {
    (permanent ? localStorage : sessionStorage).setItem(preference, "yes");
  } catch {
    /* Private browsing can block storage. Keep the in-memory choice. */
  }
}

// A fresh timer and empty form for each route. No personal data goes into storage.
export default function LeadPopup() {
  const path = usePathname();
  return <Callback key={path} hasDock={path === "/solutions"} />;
}

function Callback({ hasDock }: { hasDock: boolean }) {
  const [view, setView] = useState<"closed" | "invite" | "form">("closed");
  const panel = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);
  const phone = useRef<HTMLInputElement>(null);

  function close(permanent = false) {
    dismiss(permanent);
    setView("closed");
    if (panel.current?.contains(document.activeElement)) {
      returnTo.current?.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    if (view !== "closed" || dismissed()) return;
    const timer = window.setTimeout(() => {
      if (
        dismissed() ||
        document.hidden ||
        !document.getSelection()?.isCollapsed ||
        document.querySelector(
          'dialog[open], [data-autoscroll="on"], [aria-expanded="true"], [role="dialog"][aria-modal="true"]:not(.pointer-events-none)',
        ) ||
        document.activeElement?.matches(
          "input,textarea,select,button,[contenteditable=true]",
        ) ||
        Array.from(
          document.querySelectorAll<HTMLInputElement>(
            "#audit input, #audit textarea",
          ),
        ).some((el) => (el.type === "checkbox" ? el.checked : el.value.trim()))
      )
        return;
      const compact = window.matchMedia(
        "(max-width: 760px), (max-height: 620px)",
      ).matches;
      setView(compact ? "invite" : "form");
    }, 10000);
    return () => window.clearTimeout(timer);
  }, [view]);

  useEffect(() => {
    if (view === "closed") return;
    if (view === "form" && returnTo.current)
      name.current?.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !document.querySelector("dialog[open]"))
        close();
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [view]);

  function openForm() {
    returnTo.current = launcher.current;
    setView("form");
    if (view === "form") name.current?.focus({ preventScroll: true });
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const digits = value("phone").replace(/\D/g, "");
    if (
      !/^\+?[\d ().-]+$/.test(value("phone")) ||
      digits.length < 10 ||
      digits.length > 15 ||
      /^(\d)\1+$/.test(digits)
    ) {
      phone.current?.setCustomValidity(
        "Enter a valid phone number with 10 to 15 digits.",
      );
      phone.current?.reportValidity();
      return;
    }
    const text = [
      "Hi RevCraft, I’m " +
        value("name") +
        ". Please call me about getting more direct bookings.",
      "Phone: " + value("phone"),
      value("property") && "Property: " + value("property"),
      value("email") && "Email: " + value("email"),
    ]
      .filter(Boolean)
      .join("\n");
    const url = CONTACT.whatsapp + "?text=" + encodeURIComponent(text);
    dismiss(false);
    setView("closed");
    window.location.assign(url);
  }

  return (
    <>
      <button
        type="button"
        className={styles.launch}
        ref={launcher}
        aria-haspopup="dialog"
        onClick={openForm}
      >
        Request a callback
      </button>
      {view !== "closed" &&
        createPortal(
          <div
            className={styles.panel}
            data-dock={hasDock || undefined}
            ref={panel}
            role="dialog"
            aria-labelledby="callback-title"
            aria-describedby="callback-note"
          >
            <button
              type="button"
              className={styles.close}
              aria-label="Close callback popup"
              onClick={() => close()}
            >
              <X size={19} aria-hidden />
            </button>
            <div className={styles.brand}>RevCraft Hospitality</div>
            <h2 id="callback-title">Want more direct bookings?</h2>
            <p id="callback-note">
              Talk to us about filling rooms at your hotel or resort.
            </p>
            {view === "invite" ? (
              <button type="button" className={styles.cta} onClick={openForm}>
                Request a callback <ArrowRight aria-hidden />
              </button>
            ) : (
              <form onSubmit={submit}>
                <label>
                  Your name <span>*</span>
                  <input
                    name="name"
                    autoComplete="name"
                    required
                    pattern=".*\S.*"
                    maxLength={80}
                    ref={name}
                    placeholder="Full name"
                  />
                </label>
                <label>
                  Phone number <span>*</span>
                  <input
                    name="phone"
                    autoComplete="tel"
                    type="tel"
                    inputMode="tel"
                    required
                    maxLength={24}
                    ref={phone}
                    onInput={(event) =>
                      event.currentTarget.setCustomValidity("")
                    }
                    placeholder="+91 98765 43210"
                  />
                </label>
                <label>
                  Email <small>(optional)</small>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Property name <small>(optional)</small>
                  <input
                    name="property"
                    autoComplete="organization"
                    maxLength={120}
                    placeholder="Hotel or resort name"
                  />
                </label>
                <button type="submit" className={styles.cta}>
                  <MessageCircle aria-hidden /> Continue to WhatsApp
                </button>
                <p className={styles.note}>
                  Review your request in WhatsApp, then tap Send.{" "}
                  <a
                    href="/privacy-policy"
                    style={{ textDecoration: "underline" }}
                  >
                    Privacy Policy
                  </a>
                </p>
              </form>
            )}
            <button
              className={styles.disable}
              type="button"
              onClick={() => close(true)}
            >
              Don’t show again
            </button>
          </div>,
          document.body,
        )}
    </>
  );
}
