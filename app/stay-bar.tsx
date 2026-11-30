"use client";

import { useState } from "react";
import { Icon } from "./icons";

/** "Fri, 14 May 2027" */
const show = (date: string) =>
  date
    ? new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Choose a date";

const addDays = (date: string, days: number) => {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/**
 * The hero's stay bar. The date inputs are native (keyboard, screen readers,
 * the system picker) but drawn as the design's serif text; they belong to the
 * page's "stay" form, which a room card submits.
 */
export default function StayBar({ today }: { today: string }) {
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(addDays(today, 2));

  const pick = (e: React.MouseEvent<HTMLInputElement>) => {
    try {
      e.currentTarget.showPicker();
    } catch {
      // Older browsers: the input still takes typed dates.
    }
  };

  return (
    <div className="stay-bar" id="stay-bar" role="group" aria-label="Your stay">
      <label className="stay-cell">
        <Icon name="calendar" size={20} />
        <span className="stay-text">
          <span className="stay-label">Arrival</span>
          <span className="stay-value">{show(checkIn)}</span>
        </span>
        <Icon name="chevron-down" size={14} />
        <input
          form="stay"
          type="date"
          name="checkIn"
          value={checkIn}
          min={today}
          required
          onClick={pick}
          onChange={(e) => {
            setCheckIn(e.target.value);
            if (e.target.value && checkOut <= e.target.value) setCheckOut(addDays(e.target.value, 1));
          }}
        />
      </label>
      <label className="stay-cell">
        <Icon name="calendar" size={20} />
        <span className="stay-text">
          <span className="stay-label">Departure</span>
          <span className="stay-value">{show(checkOut)}</span>
        </span>
        <Icon name="chevron-down" size={14} />
        <input
          form="stay"
          type="date"
          name="checkOut"
          value={checkOut}
          min={addDays(checkIn || today, 1)}
          required
          onClick={pick}
          onChange={(e) => setCheckOut(e.target.value)}
        />
      </label>
      <label className="stay-cell">
        <Icon name="guests" size={20} />
        <span className="stay-text">
          <span className="stay-label">Guests</span>
          <select form="stay" name="guests" defaultValue="2" className="stay-value">
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "adult" : "adults"}
              </option>
            ))}
          </select>
        </span>
        <Icon name="chevron-down" size={14} />
      </label>
      <div className="stay-action">
        <a href="#rooms" className="cta">
          Check availability
        </a>
      </div>
    </div>
  );
}
