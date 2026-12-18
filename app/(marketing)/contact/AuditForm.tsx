"use client";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { CONTACT } from "@/lib/constants";
import { MarketSelect, popular, regionOf } from "../GuestMarkets";
import { services } from "../catalogue";
import { useDraft } from "../Enquiries";

const properties = ["Coorg", "Wayanad", "Ooty"];

function Form({
  interest = "",
  place = "",
  markets = [],
}: {
  interest?: string;
  place?: string;
  markets?: string[];
}) {
  const show = useDraft();
  const [destination, setDestination] = useState(
    properties.includes(place) ? place : "",
  );
  const [selectedCities, setSelectedCities] = useState(() => [
    ...new Set(markets.filter((city) => regionOf(city))),
  ]);
  const cities = [
    ...popular,
    ...selectedCities.filter((city) => !popular.includes(city)),
  ];
  const other = destination === "other";
  function review(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const field = (key: string) => String(form.get(key) ?? "").trim();
    const selected = form.getAll("market").join(", ");
    const lines = [
      "Hi RevCraft, I manage " +
        field("property") +
        " in " +
        (other ? field("town") : destination) +
        ".",
      "I’d like to discuss " + field("interest") + ".",
      selected && "Target guest cities: " + selected,
      field("listing") && "Property link: " + field("listing"),
      field("goals"),
    ];
    show(lines.filter(Boolean).join("\n"));
  }
  return (
    <form
      id="audit"
      action={CONTACT.whatsapp}
      target="_blank"
      rel="noopener"
      onSubmit={review}
    >
      <label>
        Property name
        <input
          id="property"
          name="property"
          autoComplete="organization"
          maxLength={90}
          pattern=".*\S.*"
          required
        />
      </label>
      <label>
        Property destination
        <select
          id="destination"
          name="destination"
          required
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        >
          <option value="">Select a destination</option>
          {properties.map((place) => (
            <option key={place}>{place}</option>
          ))}
          <option value="other">Another destination</option>
        </select>
      </label>
      {other && (
        <label id="town-label">
          Town or district
          <input
            id="town"
            name="town"
            autoComplete="address-level2"
            maxLength={80}
            pattern=".*\S.*"
            required
          />
        </label>
      )}
      <fieldset className="markets">
        <legend>Guest cities to target (optional)</legend>
        {cities.map((city) => (
          <label key={city}>
            <input
              type="checkbox"
              name="market"
              value={city}
              checked={selectedCities.includes(city)}
              onChange={(e) =>
                setSelectedCities(
                  e.target.checked
                    ? [...selectedCities, city]
                    : selectedCities.filter((item) => item !== city),
                )
              }
            />
            {city}
          </label>
        ))}
        <MarketSelect
          value=""
          onSelect={(city) => setSelectedCities([...selectedCities, city])}
          exclude={selectedCities}
        />
      </fieldset>
      <label>
        Where would you like help?
        <select
          id="interest"
          name="interest"
          defaultValue={services.find((item) => item.slug === interest)?.name ?? "Hotel marketing audit"}
        >
          <option>Hotel marketing audit</option>
          {services.map((item) => (
            <option key={item.slug}>{item.name}</option>
          ))}
          <option>Guest reviews and messaging</option>
        </select>
      </label>
      <label>
        Website or OTA listing (optional)
        <input id="listing" name="listing" inputMode="url" maxLength={400} />
      </label>
      <label>
        Booking goals (optional)
        <textarea
          id="goals"
          name="goals"
          rows={3}
          maxLength={300}
          placeholder="For example, we want more weekday bookings for our 12-room resort."
        />
      </label>
      <button className="button pine" type="submit">
        Review WhatsApp message
      </button>
      <p className="hint">
        Review your draft here, then open WhatsApp to send it.
      </p>
    </form>
  );
}
function PrefilledForm() {
  const query = useSearchParams();
  return (
    <Form
      key={query.toString()}
      interest={query.get("service") ?? ""}
      place={query.get("destination") ?? ""}
      markets={query.getAll("market")}
    />
  );
}
export function AuditForm() {
  return (
    <Suspense fallback={<Form />}>
      <PrefilledForm />
    </Suspense>
  );
}
