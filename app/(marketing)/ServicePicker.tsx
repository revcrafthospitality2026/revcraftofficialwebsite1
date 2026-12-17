"use client";

import { useState } from "react";
import { CONTACT } from "@/lib/constants";
import { Check, Plus, X, PenTool, WandSparkles, Users, Search, Megaphone, CalendarDays, Compass, Clapperboard, MessagesSquare, Palette, Camera, ChartNoAxesCombined, Network, TrendingUp, Laptop, MapPin, Sparkles, Star, Handshake, MessageCircle, Film } from "lucide-react";
import styles from "./ServicePicker.module.css";

const groups = ["All services", "Branding", "Content & creators", "Digital marketing", "Bookings & sales"];
// Category, title, icon, overview, scope
const services = [
[1,'Hotel branding',PenTool,'Give guests a clear reason to remember your property.','Brand positioning, logo direction, colours, typography and a guide for using them consistently.'],
[2,'AI content creation',WandSparkles,'Turn your photos and offers into social posts, captions and short videos.','A content plan, AI-assisted visuals and copy, and a review of room details and amenities before publication.'],
[2,'Influencer marketing',Users,'Invite travel creators who reach the guests you want.','Creator shortlist, visit brief, content approvals and enquiry tracking using dedicated links.'],
[3,'Google Ads',Search,'Reach travellers looking for a stay in your destination.','Search campaigns by guest city, keyword selection, ad copy and tracking of calls and booking enquiries.'],
[3,'Meta campaigns',Megaphone,'Promote room offers on Facebook and Instagram.','Audience selection, ad creatives, WhatsApp enquiry campaigns and reporting on lead quality.'],
[4,'OTA management',CalendarDays,'Keep listings, offers and room details accurate across booking sites.','Listing updates and offer checks on MakeMyTrip, Booking.com, Agoda, Expedia and other OTAs you use.'],
[3,'Digital marketing strategy',Compass,'Decide where to reach guests and how to spend your budget.','A review of current channels, target guest cities, seasonal priorities and a campaign calendar.'],
[2,'On-site resort videos',Clapperboard,'Show guests your real activities, from coffee walks to campfires.','A filming plan and edits for Reels and Shorts, using on-site footage or clips from your team.'],
[3,'Social media management',MessagesSquare,'Keep your Instagram and Facebook pages active throughout the season.','A publishing calendar, post scheduling, community replies and monthly performance updates.'],
[1,'Graphic design',Palette,'Create a consistent look for your offers and guest materials.','Offer creatives, brochures, story templates and digital banners in your brand colours.'],
[2,'Hotel photography',Camera,'Show rooms, dining and views as guests will experience them.','Shot planning and edited property images for booking sites, social media and your website.'],
[3,'Performance marketing',ChartNoAxesCombined,'Find out which ads lead to confirmed stays.','Campaign tracking, cost per enquiry and booking analysis using your reservation records.'],
[4,'Channel management',Network,'Keep rates and available rooms in sync on connected platforms.','Room mapping, channel manager setup, rate plan checks and connection monitoring.'],
[4,'Revenue management',TrendingUp,'Plan room prices around occupancy, weekends and local demand.','A rate calendar, review of upcoming availability and recommendations for low-demand dates.'],
[4,'Direct booking website',Laptop,'Help guests compare rooms and book directly on mobile.','Room pages, booking engine integration, WhatsApp links and enquiry tracking.'],
[3,'Local SEO',MapPin,'Help travellers find your property on Google Search and Maps.','Google Business Profile updates, destination keywords and search-friendly page improvements.'],
[3,'ChatGPT Ads pilot',Sparkles,'Explore sponsored placements where your account is eligible.','Eligibility review, offer selection and a test plan. Campaign availability depends on the platform.'],
[4,'Review management',Star,'Respond to guest feedback and spot recurring issues.','Review monitoring, AI-assisted response drafts and approval by your team.'],
[4,'Trade show visits',Handshake,'Meet travel agents and follow up on group opportunities.','Event selection, property presentation, meeting plans and follow-up. Travel costs require separate approval.'],
[4,'Guest messaging',MessageCircle,'Keep guests informed from the first enquiry to checkout.','Enquiry templates, pre-arrival reminders and post-stay feedback requests.'],
[2,'Reels & video editing',Film,'Turn your existing footage into short, shareable stories.','Clip selection, editing, subtitles, music and vertical exports for social platforms.']
] as const;

export function ServicePicker() {
  const [category, setCategory] = useState(0);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const matches = services.filter(([group, name, , summary, scope]) =>
    (!category || category === group) &&
    [groups[group], name, summary, scope].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  function toggle(name: string) {
    setSelected(current => current.includes(name)
      ? current.filter(item => item !== name)
      : [...current, name]);
  }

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
            <p>Pick one or mix and match. We’ll quote each service separately.</p>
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
          {matches.map(([, name, Icon, summary, scope]) => {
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
                <h3>{name}</h3>
                <p>{summary}</p>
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
