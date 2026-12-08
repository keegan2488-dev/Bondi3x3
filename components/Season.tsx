"use client";

import { useState } from "react";
import {
  calendarMonths,
  challengersUrl,
  events,
  proCalendarUrl,
  proCountryCount,
  proEventCount,
} from "@/content/pro";

export function Season() {
  const [month, setMonth] = useState("All");
  const shown = month === "All" ? events : events.filter((event) => event.month === month);

  return (
    <section className="section" id="calendar" aria-labelledby="calendar-title">
      <div className="wrap">
        <p className="eyebrow">2026 season</p>
        <h2 className="display" id="calendar-title">
          {proEventCount} pro events across {proCountryCount} countries in 2026.
        </h2>
        <p className="lede">World Tour, Challengers, and the two World Cups. One year on the road.</p>
        <div className="month-rail" role="tablist" aria-label="Months">
          <button type="button" role="tab" aria-selected={month === "All"} onClick={() => setMonth("All")}>
            All
          </button>
          {calendarMonths.map((name) => (
            <button key={name} type="button" role="tab" aria-selected={month === name} onClick={() => setMonth(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="event-rail" tabIndex={0} aria-label="Events">
          {shown.map((event) => (
            <article key={`${event.name}-${event.when}`} className={`event-card tier-${event.tier.toLowerCase()}`}>
              <p className="event-flag" aria-hidden="true">
                {event.flag}
              </p>
              <p className="event-tier">{event.tier}</p>
              <h3>{event.city}</h3>
              <p>{event.name}</p>
              <p className="mono">{event.when}</p>
            </article>
          ))}
        </div>
        <p className="calendar-links">
          <a href={proCalendarUrl}>World Tour on FIBA</a>
          <a href={challengersUrl}>Challengers on FIBA</a>
        </p>
      </div>
    </section>
  );
}
