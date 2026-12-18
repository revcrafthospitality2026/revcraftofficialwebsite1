"use client";
import type { FormEvent } from "react";
import { CONTACT } from "@/lib/constants";
export default function OwnerForm() {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fields = e.currentTarget.elements;
    const property = fields.namedItem("property") as HTMLInputElement;
    const place = fields.namedItem("location") as HTMLInputElement;
    const rooms = fields.namedItem("rooms") as HTMLInputElement;
    const model = fields.namedItem("model") as HTMLSelectElement;
    for (const field of [property, place]) {
      field.setCustomValidity(
        field.value.trim() ? "" : "Please enter a value.",
      );
      field.oninput = () => field.setCustomValidity("");
      if (!field.reportValidity()) return;
    }
    const topic = [
      "LEASE / RENT OR REVENUE SHARING",
      "LEASE / RENT",
      "REVENUE SHARING",
    ][model.selectedIndex];
    const message = [
      "🚨 *IMPORTANT — " + topic + " ENQUIRY*",
      "",
      "Hello RevCraft, I would like to discuss having your team operate my property.",
      "",
      "Property: " + property.value.trim(),
      "Location: " + place.value.trim(),
      "Rooms: " + rooms.value,
      "Preferred arrangement: " + model.value,
      "",
      "Please contact me to discuss the next steps.",
    ].join("\n");
    window.location.href =
      CONTACT.whatsapp + "?text=" + encodeURIComponent(message);
  }
  return (
    <form onSubmit={submit}>
      <div className="grid">
        <label>
          Property name
          <input required name="property" />
        </label>
        <label>
          Location
          <input required name="location" />
        </label>
        <label>
          Number of rooms
          <input required name="rooms" type="number" min="1" />
        </label>
        <label>
          Preferred arrangement
          <select name="model">
            <option>Explore both options</option>
            <option>Fixed lease / rent</option>
            <option>Revenue sharing</option>
          </select>
        </label>
      </div>
      <button type="submit">Request a Private Consultation　↗</button>
      <p>
        Review your enquiry in WhatsApp and tap Send to reach RevCraft at{" "}
        {CONTACT.whatsappDisplay}.
      </p>
    </form>
  );
}
