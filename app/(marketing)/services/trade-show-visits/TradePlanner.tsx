"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { WhatsApp } from "../../Enquiries";
import styles from "./TradePlanner.module.css";

import { events, buyers } from "@/lib/tradeCalendar";

export function TradePlanner() {
  const [event, setEvent] = useState(events[2]);
  const [buyer, setBuyer] = useState(buyers[0]);
  return (
    <section className={styles.planner} aria-labelledby="trade-title">
      <div className="wrap">
        <div className="eyebrow">2027 travel trade calendar</div>
        <h2 id="trade-title">Where could we represent your hotel?</h2>
        <p>Choose a show and the people you want to meet. These are planning options. Attendance, travel costs and buyer meetings need separate confirmation.</p>
        <div className={styles.events} role="group" aria-label="Choose a trade show">
          {events.map(show => (
            <div key={show.city} className={styles.event} data-active={show === event}>
              <button aria-pressed={show === event} onClick={() => setEvent(show)}>
                <span>{show.name} · {show.dates} 2027</span>
                <strong>{show.city} {show === event && <Check aria-hidden />}</strong>
                {show.focus}
              </button>
              <a href={show.url} target="_blank" rel="noopener noreferrer" aria-label={show.name + " " + show.city + " official website"}>Official website <ArrowUpRight aria-hidden /></a>
            </div>
          ))}
        </div>
        <p>Check current dates, venue and registration with the organiser before arranging travel. For other cities, ask us to research a suitable event.</p>
        <div className={styles.plan}>
          <div>
            <h3>Who would you like to meet?</h3>
            <div className={styles.options} role="group" aria-label="Choose a buyer type">
              {buyers.map(person => (
                <button key={person.name} aria-pressed={buyer === person} onClick={() => setBuyer(person)}>{person.name}</button>
              ))}
            </div>
            <WhatsApp className="button gold" topic={`a visit to ${event.name} ${event.city} (${event.dates} 2027) to meet ${buyer.name.toLowerCase()}`}>
              Discuss this visit
            </WhatsApp>
          </div>
          <div aria-live="polite">
            <div className="eyebrow">{event.name} · {event.city} · {buyer.name}</div>
            <dl>
              <dt>Before the show</dt><dd>{buyer.prep}</dd>
              <dt>Ask at the meeting</dt><dd>{buyer.goal}</dd>
              <dt>Follow up within two days</dt><dd>{buyer.follow}</dd>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
