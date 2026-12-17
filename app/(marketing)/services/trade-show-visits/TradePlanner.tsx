"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { WhatsApp } from "../../Enquiries";
import styles from "./TradePlanner.module.css";

const events = [
  {name:"SATTE", city:"New Delhi", dates:"19–21 January", url:"https://www.satte.in/", focus:"Meet North Indian agencies building longer South India itineraries."},
  {name:"OTM", city:"Mumbai", dates:"1–3 February", url:"https://otm.co.in/", focus:"Introduce your resort to multi-city operators and incentive travel agencies."},
  {name:"TTF", city:"Bengaluru", dates:"19–21 February", url:"https://www.ttfotm.com/", focus:"Pitch short drives to Coorg and Wayanad for weekend guests and corporate teams."},
  {name:"TTF", city:"Chennai", dates:"26–28 February", url:"https://www.ttfotm.com/", focus:"Discuss Ooty holidays and school-break packages with Tamil Nadu travel sellers."},
];

const buyers = [
  {name:"Travel agents", goal:"Which dates and room types sell best to your customers?", prep:"An agent rate sheet, commission terms, blackout dates and room photos.", follow:"Send an approved quote for the requested dates with a release deadline."},
  {name:"Tour operators", goal:"How many rooms, driver stays and meals does each departure need?", prep:"A sample itinerary, coach access details, group meal plans and room allocations.", follow:"Share a costed itinerary and check the next departure against available rooms."},
  {name:"Corporate planners", goal:"What is the team size, meeting format and preferred weekday window?", prep:"A floor plan, seating capacities, connectivity details and a sample offsite schedule.", follow:"Send a proposal separating rooms, meeting space, equipment and meals."},
  {name:"Wedding planners", goal:"How many guests will stay overnight and which functions need private spaces?", prep:"A venue map, room blocks, event timings, catering options and a rain plan.", follow:"Propose site visit dates and outline exclusive-use terms for the requested functions."}
];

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
