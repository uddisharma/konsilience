"use client";

import { useId, useState, type ReactNode } from "react";

// Hero illustration for /academy: a student ID card that swings in on a lanyard.
// Visitors type their name and it is printed on the card (initials in the photo slot, a barcode drawn from the
// letters). The name is also sent to the apply form below (TrainingForm listens for "training:name").
// Styles: academy.css (.kc-id-*); the swing is off under prefers-reduced-motion.

export const NAME_EVENT = "training:name";

type Props = { batch: string; length: string; mode: string };

const initials = (n: string): string =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

// 28 bars whose widths come from the name's letters, so the barcode changes as you type.
function bars(n: string): number[] {
  const seed = n || "konsilience";
  return Array.from({ length: 28 }, (_, i) => ((seed.charCodeAt(i % seed.length) * (i + 7)) % 3) + 1);
}

export default function StudentCard({ batch, length, mode }: Props): ReactNode {
  const id = useId();
  const [name, setName] = useState("");
  const clean = name.trim();

  const onChange = (v: string): void => {
    setName(v);
    window.dispatchEvent(new CustomEvent(NAME_EVENT, { detail: v.trim() }));
  };

  return (
    <div className="kc-id">
      <div className="kc-id-swing">
        <div className="kc-id-strap" aria-hidden />
        <div className="kc-id-clip" aria-hidden />
        <div className="kc-id-card" aria-label={`Student card for ${clean || "you"}`}>
          <div className="kc-id-band">
            <span>Konsilience</span>
            <span className="kc-id-role">Student</span>
          </div>
          <div className="kc-id-body">
            <div className="kc-id-photo" aria-hidden>
              {clean ? initials(clean) : <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth={1.6}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>}
            </div>
            <div className="min-w-0">
              <p className={`kc-id-name ${clean ? "" : "kc-id-name-empty"}`}>{clean || "Your name"}</p>
              <dl className="kc-id-meta">
                <dt>Batch</dt>
                <dd>{batch}</dd>
                <dt>Length</dt>
                <dd>{length}</dd>
                <dt>Mode</dt>
                <dd>{mode}</dd>
              </dl>
            </div>
          </div>
          <div className="kc-id-foot">
            <span>Seat saved when you apply</span>
            <span className="kc-id-bars" aria-hidden>
              {bars(clean).map((w, i) => (
                <i key={i} style={{ width: w }} />
              ))}
            </span>
          </div>
        </div>
      </div>

      <div className="kc-id-input">
        <label htmlFor={id}>Put your name on the card</label>
        <input id={id} value={name} onChange={(e) => onChange(e.target.value)} placeholder="Type your name" maxLength={32} autoComplete="name" />
      </div>
    </div>
  );
}
