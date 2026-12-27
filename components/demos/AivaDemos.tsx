"use client";

import { useState } from "react";
import Icon from "../ui/Icon";

// Two product views for /aiva, built from the data the old rendered images used
// (app/render-kit/compositions-a.tsx). Real markup, so they stay sharp and react to hover and focus.
// Base look comes from .tr-screen; the rest lives in app/aiva/aiva.css under .ad-*.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const TIMES = ["9:00", "11:00", "13:00", "15:00", "17:00"];
// Slots already taken, as "day-time" indexes. The booked one is Friday at 15:00, the slot in the AIVA demo.
const TAKEN = new Set(["0-0", "0-2", "1-1", "1-3", "1-4", "2-0", "2-2", "2-3", "3-1", "3-4", "4-0", "4-2"]);
const BOOKED = "4-3";
const NOTES: [string, string][] = [
  ["Sunrise Family Clinic", "Tomorrow, 15:00"],
  ["Booked", "SMS confirmation sent"],
  ["Waitlist", "Texted when a slot opens"],
];

type Slot = "free" | "taken" | "booked";
const slotState = (d: number, t: number): Slot => {
  const key = `${d}-${t}`;
  return key === BOOKED ? "booked" : TAKEN.has(key) ? "taken" : "free";
};
const STATE_TEXT: Record<Slot, string> = { free: "Free", taken: "Taken", booked: "Booked by AIVA" };

export function BookingDemo() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="tr-screen ad-booking" role="group" aria-label="Example booking: a week of appointment slots, with one booked by AIVA">
      <div className="ad-week">
        <div className="ad-grid" onMouseLeave={() => setHover(null)}>
          <span />
          {DAYS.map((d) => (
            <span key={d} className="ad-day">{d}</span>
          ))}
          {TIMES.map((time, t) => [
            <span key={time} className="ad-time">{time}</span>,
            ...DAYS.map((day, d) => {
              const state = slotState(d, t);
              const key = `${d}-${t}`;
              return (
                <button
                  key={key}
                  type="button"
                  className="ad-cell"
                  data-state={state}
                  aria-label={`${day} ${time}: ${STATE_TEXT[state]}`}
                  onMouseEnter={() => setHover(key)}
                  onFocus={() => setHover(key)}
                  onBlur={() => setHover(null)}
                >
                  {state === "booked" && <span className="ad-cell-time">{time}</span>}
                  {hover === key && (
                    <span className="ad-tip" role="status">
                      <strong>{STATE_TEXT[state]}</strong>
                      <span>{day}, {time}</span>
                    </span>
                  )}
                </button>
              );
            }),
          ])}
        </div>
        <ul className="ad-legend" aria-hidden>
          {(["free", "taken", "booked"] as Slot[]).map((s) => (
            <li key={s}>
              <span className="ad-key" data-state={s} />
              {s === "booked" ? "Booked by AIVA" : STATE_TEXT[s]}
            </li>
          ))}
        </ul>
        <table className="sr-only">
          <caption>Appointment slots this week</caption>
          <thead>
            <tr>
              <th scope="col">Time</th>
              {DAYS.map((d) => (
                <th key={d} scope="col">{d}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {TIMES.map((time, t) => (
              <tr key={time}>
                <th scope="row">{time}</th>
                {DAYS.map((d, i) => (
                  <td key={d}>{STATE_TEXT[slotState(i, t)]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="ad-notes">
        {NOTES.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const TURNS: [string, string][] = [
  ["Caller", "Two margheritas, for pickup."],
  ["AIVA", "Two margheritas. Anything else with that?"],
  ["Caller", "No, that's everything, thanks."],
];
const ITEMS: [string, string][] = [["2 ×", "Margherita"]];

export function OrderDemo() {
  return (
    <div className="tr-screen ad-order" role="group" aria-label="Example phone order: the call, and the kitchen ticket it becomes">
      <ol className="ad-turns">
        {TURNS.map(([who, text]) => (
          <li key={text} data-who={who === "AIVA" ? "aiva" : "caller"}>
            <span className="ad-who">{who}</span>
            <span className="ad-say">{text}</span>
          </li>
        ))}
      </ol>
      <div className="ad-ticket">
        <div className="ad-ticket-head">
          <span>Order</span>
          <span>Pickup</span>
        </div>
        <p className="ad-ticket-venue">Bella Notte Trattoria</p>
        {ITEMS.map(([count, item]) => (
          <p key={item} className="ad-ticket-item">
            <strong>{count}</strong> {item}
          </p>
        ))}
        <p className="ad-ticket-foot">
          <Icon name="check" className="size-4 shrink-0" strokeWidth={2} />
          Confirmed item by item
        </p>
      </div>
    </div>
  );
}
