"use client";

import { useState } from "react";

// Two data views for /ride-hailing, built from the numbers the old screenshots showed. Real markup, so they
// stay sharp and react to hover, focus and click. Base look: .tr-screen; the rest is .rh-* in app/aiva/aiva.css.

// Driver matching: drivers in the order the ride was offered, with their score.
const DRIVERS: { name: string; score: number; note: string; accepted?: boolean }[] = [
  { name: "Maya", score: 96, note: "Passed on the ride" },
  { name: "Omar", score: 92, note: "Accepted the ride", accepted: true },
  { name: "Daniel", score: 78, note: "0.8 mi away" },
];

export function MatchingDemo() {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="tr-screen rh-screen" role="group" aria-label="Example driver matching: three drivers by score, the highest passed and the next best accepted">
      <p className="tr-cap">Driver score, in the order offered</p>
      <ul className="rh-rows" onMouseLeave={() => setOn(null)}>
        {DRIVERS.map((d, i) => (
          <li key={d.name}>
            <button
              type="button"
              className="rh-row"
              data-on={i === on || undefined}
              data-hi={d.accepted || undefined}
              aria-label={`${d.name}, score ${d.score}: ${d.note}`}
              onMouseEnter={() => setOn(i)}
              onFocus={() => setOn(i)}
              onBlur={() => setOn(null)}
            >
              <span className="rh-label">
                <span className="rh-name">{d.name}</span>
                <span className="rh-meta">{d.note}</span>
              </span>
              <span className="rh-track" aria-hidden>
                <span className="rh-fill" style={{ width: `${d.score}%` }} />
              </span>
              <span className="rh-val">{d.score}</span>
            </button>
          </li>
        ))}
      </ul>
      <table className="sr-only">
        <caption>Driver score, in the order offered</caption>
        <tbody>
          {DRIVERS.map((d) => (
            <tr key={d.name}>
              <th scope="row">{d.name}</th>
              <td>{d.score}</td>
              <td>{d.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Upfront fares: the four ride types, priced before booking.
const RIDES: { name: string; detail: string; fare: number }[] = [
  { name: "Go", detail: "4 seats, 2 min away", fare: 15.2 },
  { name: "Comfort", detail: "4 seats, 4 min away", fare: 18.4 },
  { name: "XL", detail: "6 seats, 6 min away", fare: 24.9 },
  { name: "Premium", detail: "4 seats, 7 min away", fare: 34.5 },
];
const MAX_FARE = Math.max(...RIDES.map((r) => r.fare));
const money = (n: number) => `$${n.toFixed(2)}`;

export function FaresDemo() {
  const [pick, setPick] = useState(1);
  return (
    <div className="tr-screen rh-screen" role="group" aria-label="Example upfront fares: four ride types, with the chosen one highlighted">
      <p className="tr-cap">Fare by ride type, before booking</p>
      <ul className="rh-rows">
        {RIDES.map((r, i) => (
          <li key={r.name}>
            <button
              type="button"
              className="rh-row"
              data-hi={i === pick || undefined}
              data-on={i === pick || undefined}
              aria-pressed={i === pick}
              aria-label={`${r.name}, ${r.detail}, ${money(r.fare)}`}
              onClick={() => setPick(i)}
              onFocus={() => setPick(i)}
              onMouseEnter={() => setPick(i)}
            >
              <span className="rh-label">
                <span className="rh-name">{r.name}</span>
                <span className="rh-meta">{r.detail}</span>
              </span>
              <span className="rh-track" aria-hidden>
                <span className="rh-fill" style={{ width: `${(r.fare / MAX_FARE) * 100}%` }} />
              </span>
              <span className="rh-val">{money(r.fare)}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
