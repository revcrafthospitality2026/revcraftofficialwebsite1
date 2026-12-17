"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { services } from "@/app/(marketing)/catalogue";
import { useSelection } from "@/app/(marketing)/useSelection";
import { serviceAnswer, type ChatAnswer } from "@/lib/serviceChat";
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

type ChatMessage = ChatAnswer & { role: "user" | "assistant" };

async function getAiReply(history: ChatMessage[]): Promise<string | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-8).map(({role, content}) => ({role, content})) }),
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
  const pathname = usePathname();
  const solutions = pathname === "/solutions";
  const current = services.find(s => pathname === "/services/" + s.slug);
  const { selected, toggle } = useSelection();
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
  const [pending, setPending] = useState<ChatMessage | null>(null);
  const [partial, setPartial] = useState("");
  const followReply = useRef(true);

  const finish = useCallback((message: ChatMessage) => {
    setMessages(history => [...history, message]);
    setPending(null);
    setPartial("");
    setThinking(false);
  }, []);

  useEffect(() => {
    if (!pending) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = pending.content.match(/\S+\s*/g) ?? [];
    let cursor = 0;
    let timer: number;
    const reveal = () => {
      if (reduced || ++cursor >= words.length || !panel.current?.open) {
        finish(pending);
        return;
      }
      setPartial(words.slice(0, cursor).join(""));
      const pause = /[.!?]\s*$/.test(words[cursor - 1]) ? 140 : 0;
      timer = window.setTimeout(reveal, Math.min(78, 3600 / words.length) + pause);
    };
    timer = window.setTimeout(reveal, 1350);
    return () => window.clearTimeout(timer);
  }, [pending, finish]);

  useEffect(() => {
    const list = listRef.current;
    if (list && partial && followReply.current) list.scrollTop = list.scrollHeight;
  }, [partial]);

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
    const log = listRef.current;
    const last = log?.querySelector<HTMLElement>('[role="log"]')?.lastElementChild;
    if (!log || !last || !followReply.current) return;
    if (thinking) {
      log.scrollTop = log.scrollHeight;
      return;
    }
    log.scrollTop += last.getBoundingClientRect().top - log.getBoundingClientRect().top - 12;
  }, [messages, thinking]);

  async function send(text: string) {
    const query = text.trim();
    if (!query || thinking) return;

    const nextHistory: ChatMessage[] = [
      ...messages,
      { role: "user", content: query },
    ];
    followReply.current = true;
    setMessages(nextHistory);
    setInput("");
    setThinking(true);

    const answer = serviceAnswer(query, messages.at(-1)?.service ?? current?.slug);
    let reply = answer?.content ?? findAnswer(query);
    if (solutions && reply === getFallback()) {
      reply = (await getAiReply(nextHistory)) ?? reply;
    }

    const response: ChatMessage = { role: "assistant", ...answer, content: reply };
    if (!panel.current?.open) {
      finish(response);
    } else {
      setPending(response);
    }
  }

  const latest = messages.at(-1);
  const item = services.find(s => s.slug === latest?.service);
  const close = () => panel.current?.close();
  const suggestions = latest?.choices ?? (item ? item.related.map(slug =>
    services.find(s => s.slug === slug)!.name) : []);
  const actions = messages.length === 1 ? QUICK_ACTIONS : QUICK_ACTIONS.slice(0, 3);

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
        <div className={styles.scroll} ref={listRef}
          onScroll={event => {
            const list = event.currentTarget;
            if (thinking) followReply.current = list.scrollHeight - list.scrollTop - list.clientHeight < 36;
          }}>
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
          </div>
          {partial && <div className={styles.bubble} aria-hidden="true">{partial}</div>}
          {!thinking && (
            <div className={styles.assist}>
              {latest?.careers && (
                <Link className={styles.more} href="/careers" onClick={close}>Explore careers →</Link>
              )}
              {item && (
                <div className={styles.service}>
                  <Link href={"/services/" + item.slug} onClick={close}>
                    {item.slug === "trade-show-visits" ? "Open trade show planner" : item.name} ↗
                  </Link>
                  <button type="button" aria-pressed={selected.includes(item.name)}
                    onClick={() => toggle(item.name)}>
                    {selected.includes(item.name) ? "✓ Added" : "+ Add"}
                  </button>
                </div>
              )}
              {suggestions.length > 0 && (
                <>
                  {item && <strong>{latest?.choices ? "Who would you like to meet?" : "Related services"}</strong>}
                  <div className={styles.topics}>
                    {suggestions.map(name => (
                      <button key={name} type="button" onClick={() => send(name)}>{name}</button>
                    ))}
                  </div>
                </>
              )}
              {item && latest?.choices && (
                <button type="button" className={styles.more}
                  onClick={() => send("Related services")}>Related services →</button>
              )}
              {(latest?.browse || latest?.quote || selected.length > 0) && (
                <Link className={styles.more} href="/#choose-services" onClick={close}>
                  {selected.length ? "Review selection (" + selected.length + ") & get a quote" : "Choose services for a quote"} →
                </Link>
              )}
              <div className={styles.topics}>
                {current && current.slug !== item?.slug && (
                  <button type="button" onClick={() => send(current.name)}>About {current.name}</button>
                )}
                {actions.filter(action => action.query !== messages.at(-2)?.content).map(action => (
                  <button key={action.label} type="button" onClick={() => send(action.query)}>{action.label}</button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className={styles.bottom}>
          {thinking && (
            <div className={styles.replyStatus}>
              <div className={styles.typing} role="status">
                Arun is typing
                <span aria-hidden="true"><i>●</i><i>●</i><i>●</i></span>
              </div>
              {pending && (
                <button type="button" className={styles.skipReply} onClick={() => finish(pending)}>
                  Show full reply
                </button>
              )}
            </div>
          )}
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
