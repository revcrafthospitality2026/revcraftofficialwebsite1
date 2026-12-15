"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./ScrollDiamond.module.css";

const labels: Record<string, string> = {
  home: "Welcome",
  services: "Services",
  "how-it-works": "How it works",
  campaigns: "Guest markets",
  clients: "Clients",
  questions: "FAQs",
};

function AutoScroll({ dock }: { dock: boolean }) {
  const [playing, setPlaying] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!playing) return;
    let position = scrollY,
      last = performance.now(),
      frame = 0;
    const bottom = () => document.documentElement.scrollHeight - innerHeight;
    if (position >= bottom() - 1) position = 0;
    function stop() {
      cancelAnimationFrame(frame);
      setPlaying(false);
    }
    function interrupt(e: Event) {
      if (
        e.target instanceof Node &&
        button.current?.contains(e.target) &&
        (e.type === "pointerdown" ||
          e.type === "focusin" ||
          (e instanceof KeyboardEvent && ["Enter", " "].includes(e.key)))
      )
        return;
      stop();
    }
    function tick(now: number) {
      const end = bottom();
      position += Math.min(80, now - last) * 0.14;
      last = now;
      window.scrollTo({ top: Math.min(position, end), behavior: "instant" });
      if (position >= end) stop();
      else frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    const events = [
      "wheel",
      "pointerdown",
      "touchmove",
      "keydown",
      "focusin",
      "visibilitychange",
    ];
    events.forEach((type) =>
      document.addEventListener(type, interrupt, {
        capture: true,
        passive: true,
      }),
    );
    window.addEventListener("blur", stop);
    return () => {
      cancelAnimationFrame(frame);
      events.forEach((type) =>
        document.removeEventListener(type, interrupt, true),
      );
      window.removeEventListener("blur", stop);
    };
  }, [playing]);
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      ref={button}
      className={styles.auto}
      data-dock={dock || undefined}
      data-autoscroll={playing ? "on" : "off"}
      onClick={() => setPlaying((v) => !v)}
    >
      <Icon aria-hidden="true" />
      {playing ? "Pause" : "Auto scroll"}
    </button>
  );
}

export default function ScrollDiamond() {
  const path = usePathname();
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const control = rail.current!;
    const track = control.firstElementChild as HTMLElement;
    const marks = control.querySelector<HTMLElement>("[data-marks]")!;
    const tip = control.querySelector<HTMLElement>("[data-tip]")!;
    let limit = 1,
      timer = 0,
      frame = 0;
    let stops: { y: number; name: string }[] = [];
    let points: { y: number; dot: HTMLElement }[] = [];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");

    function update() {
      const y = Math.min(limit, Math.max(0, window.scrollY));
      const value = (100 * y) / limit;
      const current = stops.filter((s) => s.y <= y + 1).at(-1);
      const label = (current?.name || "Top") + " · " + Math.round(value) + "%";
      control.style.setProperty("--position", value + "%");
      control.setAttribute("aria-valuenow", String(Math.round(value)));
      if (tip.textContent !== label) {
        control.setAttribute("aria-valuetext", label);
        tip.textContent = label;
      }
      for (const { dot, y: target } of points)
        dot.classList.toggle(styles.passed, target <= y + 1);
    }
    function measure() {
      limit = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      control.hidden = limit <= 1;
      const offset =
        (document.querySelector("header")?.offsetHeight || 80) + 14;
      stops = [{ y: 0, name: path === "/" ? "Welcome" : "Overview" }];
      const sections = document.querySelectorAll<HTMLElement>(
        "main > section, main > .audit, main article.reading > h2",
      );
      sections.forEach((el) => {
        const y = el.getBoundingClientRect().top + scrollY - offset;
        const heading = (
          el.matches("h2") ? el : el.querySelector("h2,h1")
        )?.textContent?.trim();
        const title =
          labels[el.id] ||
          (el.matches(".catalogue")
            ? "Marketing"
            : el.matches(".audit")
              ? "Enquiry"
              : heading);
        if (title && y > 20 && y < limit - 20)
          stops.push({
            y,
            name: title.length > 27 ? title.slice(0, 25) + "…" : title,
          });
      });
      stops.push({ y: limit, name: "Contact" });
      const spacing = (limit * 16) / Math.max(1, track.clientHeight);
      points = [];
      marks.replaceChildren();
      for (const { y } of stops) {
        if (
          y !== 0 &&
          y !== limit &&
          (y - points[points.length - 1].y < spacing || limit - y < spacing)
        )
          continue;
        const dot = document.createElement("i");
        dot.style.top = (100 * y) / limit + "%";
        marks.append(dot);
        points.push({ y, dot });
      }
      update();
    }
    function scroll() {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          update();
        });
      control.classList.add(styles.moving);
      clearTimeout(timer);
      timer = window.setTimeout(
        () => control.classList.remove(styles.moving),
        900,
      );
    }
    function go(top: number, animate = true) {
      window.scrollTo({
        top,
        behavior: animate && !reduced.matches ? "smooth" : "instant",
      });
    }
    function key(e: KeyboardEvent) {
      const next = points.find((s) => s.y > scrollY + 2)?.y ?? limit;
      const prev = points.filter((s) => s.y < scrollY - 2).at(-1)?.y ?? 0;
      const keys: Record<string, number> = {
        Home: 0,
        End: limit,
        ArrowUp: prev,
        ArrowDown: next,
        PageUp: scrollY - innerHeight * 0.85,
        PageDown: scrollY + innerHeight * 0.85,
      };
      if (Object.hasOwn(keys, e.key)) {
        e.preventDefault();
        go(keys[e.key]);
      }
    }
    function seek(e: PointerEvent, snap: boolean) {
      const rect = track.getBoundingClientRect();
      const target = ((e.clientY - rect.top) / rect.height) * limit;
      const point = points.find(
        (p) => (Math.abs(p.y - target) * rect.height) / limit < 8,
      );
      go(snap && point ? point.y : target, snap);
    }
    function start(e: PointerEvent) {
      if (!e.isPrimary || e.button !== 0) return;
      control.setPointerCapture(e.pointerId);
      seek(e, true);
    }
    function drag(e: PointerEvent) {
      if (control.hasPointerCapture(e.pointerId)) seek(e, false);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(document.querySelector("main")!);
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    control.addEventListener("pointerdown", start);
    control.addEventListener("pointermove", drag);
    control.addEventListener("keydown", key);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scroll);
      control.removeEventListener("pointerdown", start);
      control.removeEventListener("pointermove", drag);
      control.removeEventListener("keydown", key);
    };
  }, [path]);

  return (
    <>
      <div
        ref={rail}
        hidden
        className={styles.rail}
        data-dock={path === "/solutions" || undefined}
        role="slider"
        tabIndex={0}
        aria-label="Page position"
        aria-orientation="vertical"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <div className={styles.track} aria-hidden="true">
          <div className={styles.fill} />
          <div data-marks="" />
          <div className={styles.diamond}>
            <span data-tip="" />
          </div>
        </div>
      </div>
      <AutoScroll key={path} dock={path === "/solutions"} />
    </>
  );
}
