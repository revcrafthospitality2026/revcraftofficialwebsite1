"use client";
import Link from "next/link";
import { useState } from "react";

import { MarketSelect, popular, regionOf } from "./GuestMarkets";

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
function sampleAd(place: keyof typeof ads, city: string) {
  if (city === "Bengaluru" || city === "Hyderabad" || city === "Chennai")
    return ads[place][city];
  const region = regionOf(city);
  if (region === "North India")
    return `Planning a trip south from ${city}? Compare three-night stays in ${place}, transfer options and places to explore nearby.`;
  if (region === "Andhra Pradesh")
    return `From ${city} to ${place} with the family? Check room layouts, meal options and the total price for your dates.`;
  if (region === "Tamil Nadu")
    return `Taking a break from ${city}? Find a stay in ${place} with room for everyone. Check available dates and breakfast options.`;
  return `A weekend away from ${city}? Explore two-night stays in ${place} and check parking, check-in times and rates.`;
}
export function CampaignPlanner() {
  const [place, setPlace] = useState(places[0]);
  const [city, setCity] = useState(popular[0]);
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
              {popular.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={item === city}
                  onClick={() => setCity(item)}
                >
                  {item}
                </button>
              ))}
              <MarketSelect
                value={popular.includes(city) ? "" : city}
                onSelect={setCity}
              />
            </fieldset>
          </div>
          <div className="ideas" aria-live="polite" aria-atomic="true">
            <article>
              <div className="eyebrow">
                Sample ad · {city} to {place}
              </div>
              <blockquote>“{sampleAd(place, city)}”</blockquote>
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
