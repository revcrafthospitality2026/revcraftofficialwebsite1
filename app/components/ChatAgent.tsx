"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ChatAgent.module.css";
import { usePathname } from "next/navigation";
import {
  MessagesSquare,
  X,
  Send,
  Phone,
  MessageCircle as WhatsAppIcon,
} from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ARUN_OPEN_EVENT, ARUN_ASK_EVENT } from "@/lib/chatBus";
import {
  findAnswer,
  getGreeting,
  getFallback,
  QUICK_ACTIONS,
} from "@/lib/knowledge";

type ChatMessage = { role: "user" | "assistant"; content: string };

async function getAiReply(history: ChatMessage[]): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-8) }),
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data?.reply === "string" && data.reply.trim()
      ? data.reply.trim()
      : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export default function ChatAgent() {
  const solutions = usePathname() === "/solutions";
  const panel = useRef<HTMLDialogElement>(null);
  function show() {
    panel.current?.showModal();
    if (window.matchMedia("(pointer:fine)").matches)
      panel.current?.querySelector("input")?.focus();
  }
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { role: "assistant", content: getGreeting() },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openHandler = () => show();
    const askHandler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      show();
      if (detail) void send(detail);
    };
    window.addEventListener(ARUN_OPEN_EVENT, openHandler);
    window.addEventListener(ARUN_ASK_EVENT, askHandler as EventListener);
    return () => {
      window.removeEventListener(ARUN_OPEN_EVENT, openHandler);
      window.removeEventListener(ARUN_ASK_EVENT, askHandler as EventListener);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  async function send(text: string) {
    const query = text.trim();
    if (!query || thinking) return;

    const nextHistory: ChatMessage[] = [
      ...messages,
      { role: "user", content: query },
    ];
    setMessages(nextHistory);
    setInput("");
    setThinking(true);

    let reply = findAnswer(query);
    if (solutions && reply === getFallback()) {
      reply = (await getAiReply(nextHistory)) ?? reply;
    }

    setThinking(false);
    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
  }

  return (
    <>
      <button
        className={styles.launch}
        data-dock={solutions || undefined}
        type="button"
        aria-label="Chat with Arun"
        aria-haspopup="dialog"
        onClick={show}
      >
        <MessagesSquare aria-hidden="true" /> Ask Arun
      </button>
      <dialog
        className={styles.panel}
        ref={panel}
        aria-labelledby="arun-title"
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            panel.current?.close();
        }}
      >
        <div className={styles.top}>
          <span aria-hidden="true">A</span>
          <div>
            <strong id="arun-title">Arun</strong>
            <small>RevCraft virtual assistant</small>
          </div>
          <button
            type="button"
            aria-label="Close chat"
            onClick={() => panel.current?.close()}
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <div className={styles.scroll} ref={listRef}>
          <div
            role="log"
            aria-label="Conversation with Arun"
            aria-live="polite"
          >
            {messages.map((m, i) => (
              <div key={i} className={styles.bubble} data-role={m.role}>
                {m.content}
              </div>
            ))}
            {thinking && <div>Checking…</div>}
          </div>
          <div className={styles.topics}>
            {QUICK_ACTIONS.map((qa) => (
              <button
                key={qa.label}
                type="button"
                disabled={thinking}
                onClick={() => send(qa.query)}
              >
                {qa.label}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <input
              id="arun-input"
              aria-label="Message Arun"
              placeholder="Ask about RevCraft…"
              maxLength={500}
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              aria-label="Send message"
              disabled={!input.trim() || thinking}
            >
              <Send aria-hidden="true" />
            </button>
          </form>
          {solutions && (
            <small>
              Unmatched questions may use AI. Avoid private details.
            </small>
          )}
          <div>
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon aria-hidden="true" /> WhatsApp
            </a>
            <a href={CONTACT.phoneTel}>
              <Phone aria-hidden="true" /> Call
            </a>
            <a href="/privacy-policy">Privacy</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
