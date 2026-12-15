"use client";

import { createContext, useContext, useRef, useState } from "react";
import { CONTACT } from "@/lib/constants";

const Draft = createContext<(text: string) => void>(() => {});
export function useDraft() {
  return useContext(Draft);
}

export function WhatsApp({
  topic = "marketing our property",
  className,
  children,
}: {
  topic?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const show = useDraft();
  const message =
    "Hi RevCraft, I manage ___ in ___. I’d like to discuss " + topic + ".";
  return (
    <a
      className={className}
      href={CONTACT.whatsapp + "?text=" + encodeURIComponent(message)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        show(message);
      }}
    >
      {children}
    </a>
  );
}

export function Enquiries({ children }: { children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  const drafts = useRef(new Map<string, string>());
  const target = useRef("");
  function show(text: string) {
    target.current = text;
    setMessage(drafts.current.get(text) ?? text);
    dialog.current?.showModal();
  }
  return (
    <Draft.Provider value={show}>
      {children}
      <dialog
        id="enquiry"
        ref={dialog}
        aria-labelledby="dialogTitle"
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          )
            e.currentTarget.close();
        }}
      >
        <form method="dialog">
          <button aria-label="Close" className="close">
            ×
          </button>
        </form>
        <div className="eyebrow">RevCraft Hospitality</div>
        <h2 id="dialogTitle">Get in touch</h2>
        <label htmlFor="message">Your WhatsApp message</label>
        <textarea
          id="message"
          rows={5}
          maxLength={1200}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            drafts.current.set(target.current, e.target.value);
          }}
        />
        <p>You can review and send your message in WhatsApp.</p>
        <a
          className="button pine"
          id="send"
          href={
            CONTACT.whatsapp + "?text=" + encodeURIComponent(message.trim())
          }
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden="true">
            <use href="#whatsapp" />
          </svg>
          Continue to WhatsApp
        </a>
        <a className="call" href={CONTACT.phoneTel}>
          <svg aria-hidden="true">
            <use href="#phone" />
          </svg>
          Call {CONTACT.phoneDisplay}
        </a>
      </dialog>
    </Draft.Provider>
  );
}
