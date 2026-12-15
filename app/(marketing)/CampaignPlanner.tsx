"use client";
import Link from "next/link";
import { useState } from "react";

const ads = {
  Coorg: {
    Bengaluru:
      "Spend Saturday morning among the coffee plants. Check two-night cottage stays in Coorg.",
    Hyderabad:
      "Planning a Coorg break together? See the bedrooms, shared spaces and full-stay price.",
    Chennai:
      "Find a Coorg cottage that fits the whole family. Compare beds, meals and dates.",
  },
  Wayanad: {
    Bengaluru:
      "See your own pool and villa before you book. Check available weekends in Wayanad.",
    Hyderabad:
      "Three nights in Wayanad, with time for a morning trail and a slow day at the resort.",
    Chennai:
      "Explore Wayanad at your own pace. See family cottages, dining and rainy-day options.",
  },
  Ooty: {
    Bengaluru:
      "Driving to Ooty? Check hill-view rooms, parking and Friday check-in before you leave.",
    Hyderabad:
      "Make Ooty your base for three nights. See a sample hill itinerary and room options.",
    Chennai:
      "Plan an Ooty family holiday. Compare connecting rooms, extra beds and breakfast options.",
  },
};
const places = Object.keys(ads) as (keyof typeof ads)[];
const cities = Object.keys(ads.Coorg) as (keyof typeof ads.Coorg)[];
export function CampaignPlanner() {
  const [place, setPlace] = useState(places[0]);
  const [city, setCity] = useState(cities[0]);
  return (
    <section className="section planner" id="campaigns">
      <div className="wrap">
        <div className="eyebrow">Hotel advertising</div>
        <h2>What could your guests see?</h2>
        <div className="plan-layout">
          <div className="plan-inputs">
            <fieldset className="switches">
              <legend>Where is your property?</legend>
              {places.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === place}
                  onClick={() => setPlace(item)}
                >
                  {item}
                </button>
              ))}
            </fieldset>
            <fieldset className="switches">
              <legend>Where are your guests coming from?</legend>
              {cities.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === city}
                  onClick={() => setCity(item)}
                >
                  {item}
                </button>
              ))}
            </fieldset>
          </div>
          <div className="ideas" aria-live="polite" aria-atomic="true">
            <article>
              <div className="eyebrow">
                Sample ad · {city} to {place}
              </div>
              <blockquote>“{ads[place][city]}”</blockquote>
              <div className="plan-actions">
                <Link
                  href={{
                    pathname: "/contact",
                    query: { destination: place, market: city },
                  }}
                  className="text-link"
                >
                  Ask about this ad
                </Link>
                <Link
                  href={"/destinations/" + place.toLowerCase()}
                  className="text-link"
                >
                  More ideas for {place}
                </Link>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
