"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/constants";
import { Check, Plus, X, Search, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "./catalogue";
import { useSelection } from "./useSelection";
import styles from "./ServicePicker.module.css";

const groups = ["All services", "Branding", "Content & creators", "Digital marketing", "Bookings & sales"];
export function ServicePicker() {
  const [category, setCategory] = useState(0);
  const [query, setQuery] = useState("");
  const { selected, toggle } = useSelection();
  const matches = services.filter(({group, name, summary, scope}) =>
    (!category || category === group) &&
    [groups[group], name, summary, scope].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  const message = [
    "Hello RevCraft, please quote each of these services separately for my property.",
    ...selected.map((name, index) => (index + 1) + ". " + name),
    "Please list any advertising spend separately."
  ].join("\n");

  return (
    <section id="choose-services" className={styles.picker} aria-labelledby="picker-title">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <div className="eyebrow">Our services</div>
            <h2 id="picker-title">What does your hotel need?</h2>
            <p>Open a card for details or add services for an itemised quote.</p>
          </div>
          <label className={styles.search}>
            <Search aria-hidden="true" />
            <input type="search" aria-label="Search services" placeholder="Search services"
              value={query} onChange={event => setQuery(event.target.value)} />
          </label>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter services">
          {groups.map((label, index) => (
            <button key={label} aria-pressed={category === index} onClick={() => setCategory(index)}>{label}</button>
          ))}
        </div>
        {selected.length > 0 && (
          <div className={styles.selection}>
            <div className={styles.filters}>
              {selected.map(name => (
                <button key={name} aria-label={"Remove " + name} onClick={() => toggle(name)}>
                  {name} <X aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        )}
        {!matches.length && (
          <p role="status">No matching services. <button className={styles.reset}
            onClick={() => { setQuery(""); setCategory(0); }}>Show all services</button></p>
        )}
        <div className={styles.grid}>
          {matches.map(({slug, name, Icon, summary, scope}) => {
            const added = selected.includes(name);
            return (
              <article key={name} className={styles.card} data-selected={added}>
                <div className={styles.top}>
                  <Icon aria-hidden="true" />
                  <button aria-label={"Select " + name} aria-pressed={added} onClick={() => toggle(name)}>
                    {added ? <Check aria-hidden="true" /> : <Plus aria-hidden="true" />}
                    {added ? "Added" : "Add"}
                  </button>
                </div>
                <h3>
                  <Link href={`/services/${slug}`} prefetch={false}>
                    {name} <ArrowUpRight aria-hidden="true" />
                  </Link>
                </h3>
                <p>{summary}</p>
                {slug==="ai-generated-videos" && <Link className="text-link" style={{position:"relative",zIndex:1,alignSelf:"flex-start"}} href="/services/ai-generated-videos#reel" prefetch={false}>Watch a 15-second reel →</Link>}
                <details>
                  <summary>What’s included</summary>
                  <p>{scope}</p>
                </details>
              </article>
            );
          })}
        </div>
        {selected.length > 0 && (
          <div className={styles.quote}>
            <a href="#choose-services" aria-live="polite">{selected.length} selected</a>
            <a target="_blank" rel="noopener noreferrer"
              href={CONTACT.whatsapp + "?text=" + encodeURIComponent(message)}>Get quote on WhatsApp</a>
          </div>
        )}
      </div>
    </section>
  );
}
