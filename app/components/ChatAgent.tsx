"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, X, Send, Phone, MessageCircle as WhatsAppIcon } from "lucide-react";
import { CONTACT } from "@/lib/constants";
import { ARUN_OPEN_EVENT, ARUN_ASK_EVENT } from "@/lib/chatBus";
import { findAnswer, getGreeting, getFallback, QUICK_ACTIONS } from "@/lib/knowledge";

type ChatMessage = { role: "user" | "assistant"; content: string };

const UNAVAILABLE =
  "Arun is temporarily unavailable. Please use WhatsApp or Call.";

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
    return typeof data?.reply === "string" && data.reply.trim() ? data.reply.trim() : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export default function ChatAgent() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    { role: "assistant", content: getGreeting() },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const openHandler = () => setOpen(true);
    const askHandler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setOpen(true);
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
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  async function send(text: string) {
    const query = text.trim();
    if (!query || thinking) return;

    const nextHistory: ChatMessage[] = [...messages, { role: "user", content: query }];
    setMessages(nextHistory);
    setInput("");
    setThinking(true);

    let reply: string;
    try {
      const aiReply = await getAiReply(nextHistory);
      if (aiReply) {
        reply = aiReply;
      } else {
        // AI backend not configured or unavailable — fall back to the
        // local, deterministic knowledge engine. This always works.
        await new Promise((r) => setTimeout(r, 450));
        reply = findAnswer(query) ?? getFallback();
      }
    } catch {
      reply = UNAVAILABLE;
    }

    setThinking(false);
    setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Chat with Arun, RevCraft Hospitality AI"
        className={`fixed z-50 flex items-center gap-2.5 rounded-full bg-gold px-5 py-3.5 text-pine shadow-soft hover:bg-gold-light transition-all lg:bottom-6 lg:right-24 bottom-20 right-4 ${
          open ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"
        }`}
        style={{ transitionDuration: "220ms" }}
      >
        <Bot size={20} aria-hidden />
        <span className="text-sm font-medium hidden sm:inline">Talk to Arun</span>
      </button>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chat with Arun, RevCraft Hospitality AI"
        className={`fixed z-50 inset-0 sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[400px] sm:rounded-2xl sm:border flex flex-col overflow-hidden border-gold-dim/30 bg-mist shadow-soft transition-all duration-200 ${
          open
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 translate-y-4"
        }`}
      >
        <div className="flex items-center justify-between bg-pine px-5 py-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/90 text-pine">
              <Bot size={18} aria-hidden />
            </div>
            <div>
              <p className="text-mist font-display text-base leading-none">Arun</p>
              <p className="text-ivory/55 text-xs mt-1">Arun · RevCraft Hospitality AI</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="text-ivory/70 hover:text-gold-light p-1.5"
          >
            <X size={20} aria-hidden />
          </button>
        </div>

        <div
          ref={listRef}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
          aria-live="polite"
        >
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.9rem] leading-relaxed ${
                  m.role === "user"
                    ? "bg-gold text-pine rounded-br-sm"
                    : "bg-ivory text-ink border border-line rounded-bl-sm"
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-sm border border-line bg-ivory px-4 py-3 flex gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-dim motion-safe:animate-bounce [animation-delay:0ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-gold-dim motion-safe:animate-bounce [animation-delay:150ms]" />
                <span className="h-1.5 w-1.5 rounded-full bg-gold-dim motion-safe:animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}

          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {QUICK_ACTIONS.map((qa) => (
                <button
                  key={qa.label}
                  type="button"
                  onClick={() => send(qa.query)}
                  className="rounded-full border border-gold-dim/40 px-3.5 py-1.5 text-xs text-ink-soft hover:border-gold hover:text-ink transition-colors"
                >
                  {qa.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-line px-3 py-2.5 flex items-center gap-2 bg-ivory/40">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open WhatsApp"
            className="p-2 text-ink-soft hover:text-gold-dim shrink-0"
          >
            <WhatsAppIcon size={18} aria-hidden />
          </a>
          <a
            href={CONTACT.phoneTel}
            aria-label="Call RevCraft"
            className="p-2 text-ink-soft hover:text-gold-dim shrink-0"
          >
            <Phone size={18} aria-hidden />
          </a>
          <form
            className="flex flex-1 items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <label htmlFor="arun-input" className="sr-only">
              Message Arun
            </label>
            <input
              id="arun-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Arun anything..."
              className="flex-1 rounded-full border border-line bg-mist px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/60 focus:border-gold outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || thinking}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-pine disabled:opacity-40 hover:bg-gold-light transition-colors"
            >
              <Send size={16} aria-hidden />
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
