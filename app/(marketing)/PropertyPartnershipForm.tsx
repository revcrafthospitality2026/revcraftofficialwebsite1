"use client";
import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/constants";

const fields = [
  ["owner", "Owner name", "text"], ["property", "Property name", "text"],
  ["location", "Property location", "text"], ["type", "Property type", "select"],
  ["rooms", "Number of rooms", "number"], ["status", "Current operating status", "select"],
  ["management", "Existing management arrangement", "text"],
  ["marketing", "Current marketing situation", "textarea"],
  ["requirements", "Preferred partnership requirements", "textarea"],
  ["phone", "Contact number", "tel"], ["message", "Additional message", "textarea"],
] as const;

export function PropertyPartnershipForm() {
  const [values, setValues] = useState<Record<string,string>>({});
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = ["Hello RevCraft, I would like to submit my property for a partnership assessment.", ...fields.map(([key,label]) => label + ": " + (values[key] || "Not provided"))];
    window.location.href = CONTACT.whatsapp + "?text=" + encodeURIComponent(lines.join("\n"));
  }
  return <form className="rc-form" onSubmit={submit}>
    <div className="rc-form-grid">
      {fields.map(([key,label,type]) => <label key={key}>{label}
        {type === "select" ? <select required={["type","status"].includes(key)} value={values[key] || ""} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))}>
          <option value="">Select</option>
          {(key === "type" ? ["Resort","Boutique hotel","Homestay","Villa","Nature resort","Other"] : ["Currently operating","Temporarily closed","Under development"]).map(x=><option key={x}>{x}</option>)}
        </select> : type === "textarea" ? <textarea rows={3} value={values[key] || ""} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))}/> : <input type={type} min={type==="number" ? 1 : undefined} required={["owner","property","location","phone"].includes(key)} value={values[key] || ""} onChange={e=>setValues(v=>({...v,[key]:e.target.value}))}/>}
      </label>)}
    </div>
    <p className="rc-form-note">Your details are placed into a WhatsApp draft for you to review and send. This form does not save information to a database.</p>
    <button className="rc-button rc-button-gold" type="submit">Submit your property for assessment ↗</button>
  </form>;
}