"use client";

import type { CSSProperties, ReactNode } from "react";
import { Check, In, Scene, useOn } from "./Scene";

const css = (vars: Record<string, string | number>) => vars as CSSProperties;

function Say({ at, me, lang, children }: { readonly at: number; readonly me?: boolean; readonly lang?: string; readonly children: ReactNode }) {
  return <In at={at} className={`fs-say ${me ? "fs-say-me" : ""}`}><span lang={lang}>{children}</span></In>;
}

/* ---------- Booking: the slot fills as the caller is answered ---------- */
const HOURS = ["13:00", "14:00", "15:00", "16:00", "17:00"];
const SLOT = "15:00";

function BookingBody() {
  const asked = useOn(2) || undefined;
  const booked = useOn(3) || undefined;
  return (
    <div className="fx-booking">
      <div className="fs-talk">
        <Say at={1}>Can I come in tomorrow at three?</Say>
        <Say at={3} me>15:00 is free. You&rsquo;re booked in.</Say>
      </div>
      <div className="fx-day" data-asked={asked} data-booked={booked}>
        <span className="fs-title">Tomorrow</span>
        {HOURS.map((h) => (
          <span key={h} className="fx-hour">
            <span className="fs-num">{h}</span>
            {h === SLOT && (
              <span className="fx-slot">
                <strong>Sunrise Family Clinic</strong>
                <In at={4} className="fs-in fx-slot-note"><Check />Booked, SMS sent</In>
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Orders: the kitchen ticket prints as the caller speaks ---------- */
function OrderBody() {
  return (
    <div className="fx-order">
      <div className="fs-talk">
        <Say at={1}>Two margheritas, for pickup.</Say>
        <Say at={2} me>Two margheritas, for pickup. Got it.</Say>
      </div>
      <In at={3} className="fx-ticket">
        <span className="fx-ticket-head"><span>Bella Notte Trattoria</span><span>Pickup</span></span>
        <strong>2 × Margherita</strong>
        <In at={4} className="fs-in fx-ticket-foot"><Check />Confirmed item by item</In>
      </In>
    </div>
  );
}

/* ---------- Languages: the list rolls to the caller's own ---------- */
const LANGS: [string, string][] = [["English", "en"], ["हिन्दी", "hi"], ["Español", "es"], ["Français", "fr"], ["Deutsch", "de"], ["Italiano", "it"], ["Português", "pt"], ["日本語", "ja"]];
const REEL = [...LANGS, ...LANGS.slice(0, 4)]; // rolls once through all eight, then stops on Español
const STOP = LANGS.length + 2;

function LanguageBody() {
  const roll = useOn(2) || undefined;
  const set = useOn(3) || undefined;
  return (
    <div className="fx-lang">
      <div className="fx-reel" data-roll={roll} data-set={set} style={css({ "--stop": STOP })}>
        <div>{REEL.map(([name, code], i) => <span key={i} lang={code} data-on={i === STOP || undefined}>{name}</span>)}</div>
      </div>
      <div className="fs-talk">
        <Say at={1} lang="es">¿Tienen opciones veganas?</Say>
        <Say at={3} me lang="es">Sí, claro. Le cuento las opciones.</Say>
      </div>
    </div>
  );
}

/* ---------- Summary: the call's sound wave, and what came out of it ---------- */
const WAVE = Array.from({ length: 84 }, (_, i) => {
  const talk = Math.abs(Math.sin(i * 0.23) * Math.cos(i * 0.071)); // turns of speech
  return Math.round(10 + talk * 74 + ((i * 47) % 17));
});
const MOMENTS = [20, 53]; // bars where the order and the catering question come up
const NEAR = 3;

function SummaryBody() {
  const on = useOn(1) || undefined;
  const mark = useOn(2) || undefined;
  return (
    <div className="fx-summary">
      <div className="fx-wave" data-on={on} data-mark={mark}>
        {WAVE.map((h, i) => (
          <i key={i} data-hit={MOMENTS.some((m) => Math.abs(m - i) <= NEAR) || undefined} style={css({ height: `${Math.min(h, 100)}%`, "--d": `${i * 16}ms` })} />
        ))}
      </div>
      <div className="fx-notes">
        <In at={2} className="fs-in fx-note">
          <span className="fs-cap">Call summary</span>
          <strong className="fs-title">Positive, 1 follow-up</strong>
          <span className="fx-note-done"><Check />Pickup order confirmed</span>
        </In>
        <In at={3} className="fs-in fx-note">
          <span className="fs-cap">Action item for your team</span>
          <strong className="fs-title">Call back about catering</strong>
          <span className="fx-note-done"><Check />Logged when a person is needed</span>
        </In>
      </div>
    </div>
  );
}

export default function AivaScene({ id }: { readonly id: string }) {
  switch (id) {
    case "aiva-booking":
      return <Scene at={[250, 1300, 2100, 2900]} label="A caller asks to come in tomorrow at three. AIVA answers that 15:00 is free, books Sunrise Family Clinic and sends an SMS"><BookingBody /></Scene>;
    case "aiva-order":
      return <Scene at={[250, 1350, 2150, 3100]} label="A caller orders two margheritas for pickup. AIVA repeats it back and Bella Notte Trattoria gets a ticket, confirmed item by item"><OrderBody /></Scene>;
    case "aiva-language":
      return <Scene at={[250, 1100, 2900]} label="A caller asks in Spanish about vegan options. AIVA switches to Español, one of eight languages, and answers in Spanish"><LanguageBody /></Scene>;
    default:
      return <Scene at={[200, 1900, 2600]} label="A call turned into notes: positive, one follow-up, pickup order confirmed, and an action item to call back about catering"><SummaryBody /></Scene>;
  }
}
