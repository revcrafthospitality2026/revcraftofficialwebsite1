"use client";
import { useState, useRef } from "react";
const samples = [
  {
    review:
      "The room had an amazing view, but we waited 40 minutes to check in after a long drive.",
    action: "Ask the front desk to review room readiness at arrival time.",
    reply:
      "We’re glad you enjoyed the view. Waiting 40 minutes after a long drive was a frustrating start to your stay. We’re sorry for the delay and will review check-in timing with our front desk.",
  },
  {
    review:
      "The appam and stew were wonderful. The breakfast team even packed some fruit for our early trek.",
    action: "Pass the guest’s thanks along to the breakfast team.",
    reply:
      "We’re delighted you enjoyed the appam and stew. Our breakfast team will be happy to hear the fruit helped you get an early start. We hope you had a wonderful trek!",
  },
  {
    review:
      "The cottage was spotless. We had to call twice for extra towels in the evening.",
    action: "Check how the evening shift tracks requests for fresh towels.",
    reply:
      "Thank you for noticing the care our housekeepers put into your cottage. We’re sorry you had to call twice for towels. We’ll review how evening requests reach the housekeeping team.",
  },
];

export function ReviewDemo() {
  const [selected, select] = useState(0);
  const [replies, update] = useState(() => samples.map((item) => item.reply));
  const [status, setStatus] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    if (!replies[selected].trim()) return setStatus("Enter a reply first.");
    try {
      await navigator.clipboard.writeText(replies[selected]);
      setStatus("Copied");
    } catch {
      field.current?.focus();
      field.current?.select();
      setStatus("Text selected. Use Copy on your device.");
    }
  }
  return (
    <section
      className="section demo"
      id="ai-reviews"
      aria-labelledby="reviewsTitle"
    >
      <div className="wrap split">
        <div>
          <div className="eyebrow">AI review management</div>
          <h2 id="reviewsTitle">From guest feedback to a thoughtful reply</h2>
          <p>
            See how your team could spot a service issue and prepare a personal
            response. Choose a sample review to try it.
          </p>
          <div className="choices" role="group" aria-label="Sample reviews">
            {["Check-in", "Breakfast", "Housekeeping"].map((name, i) => (
              <button
                key={name}
                onClick={() => {
                  select(i);
                  setStatus("");
                }}
                aria-pressed={i === selected}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="review">
          <div className="label">Sample guest review</div>
          <div aria-live="polite" aria-atomic="true">
            <blockquote id="quote">“{samples[selected].review}”</blockquote>
            <p className="action" id="followUp">
              {samples[selected].action}
            </p>
          </div>
          <label className="label" htmlFor="reply">
            Suggested reply
          </label>
          <textarea
            id="reply"
            rows={5}
            ref={field}
            value={replies[selected]}
            onChange={(e) => {
              update(
                replies.map((v, i) => (i === selected ? e.target.value : v)),
              );
              setStatus("");
            }}
          />
          <div className="copy-row">
            <button id="copy" className="text-link" onClick={copy}>
              Copy reply
            </button>
            <span role="status" id="copy-result">
              {status}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
