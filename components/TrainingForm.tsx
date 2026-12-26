"use client";

import { useEffect, useId, useState, type FormEvent, type ReactNode } from "react";
import { submitForm } from "@/lib/submitForm";
import { levels, programs } from "@/lib/training";
import { Field } from "./ContactForm";
import FormGuard from "./FormGuard";

const selectCls =
  "w-full appearance-none border-b border-white/40 bg-transparent pt-6 pb-2 text-white outline-none transition-colors focus:border-white [&>option]:bg-[#111] [&>option]:text-white";
const labelCls = "pointer-events-none absolute top-1 left-0 text-xs text-white/70";

function Select({ id, label, options, value, onChange, required = true }: { id: string; label: string; options: readonly string[]; value: string; onChange: (v: string) => void; required?: boolean }): ReactNode {
  return (
    <div className="relative">
      <select id={id} name={id.split("-").pop()} required={required} value={value} onChange={(e) => onChange(e.target.value)} className={selectCls}>
        <option value="" disabled>
          Select...
        </option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && " *"}
      </label>
      <svg aria-hidden viewBox="0 0 24 24" className="pointer-events-none absolute right-0 bottom-3 size-4 text-white/60" fill="none" stroke="currentColor" strokeWidth={2}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}

// Training enrolment enquiry. Sent to the sales inbox as type "training" (see app/api/contact/route.ts).
// Any element with data-track="<program slug>" pre-selects that program when clicked (the batch cards use this).
export default function TrainingForm(): ReactNode {
  const uid = useId().replaceAll(":", "");
  const f = (name: string): string => `${uid}-${name}`;
  const [track, setTrack] = useState("");
  const [level, setLevel] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent): void => {
      const slug = (e.target as HTMLElement).closest<HTMLElement>("[data-track]")?.dataset.track;
      const picked = programs.find((t) => t.slug === slug);
      if (picked) setTrack(picked.title);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // The hero's student card sends the name typed on it; fill the name field unless the visitor typed one here.
  useEffect(() => {
    const onName = (e: Event): void => {
      const el = document.getElementById(`${uid}-name`) as HTMLInputElement | null;
      if (!el || (el.value && el.value !== el.dataset.card)) return;
      el.value = el.dataset.card = (e as CustomEvent<string>).detail;
    };
    window.addEventListener("training:name", onName);
    return () => window.removeEventListener("training:name", onName);
  }, [uid]);

  const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setSending(true);
    setError("");
    const res = await submitForm(e.currentTarget, "training");
    if (res.ok) setDone(true);
    else setError(res.error);
    setSending(false);
  };

  if (done) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 rounded-3xl border border-line bg-card p-10 text-center">
        <span className="grid size-14 place-items-center rounded-full bg-primary">
          <svg aria-hidden viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth={3}>
            <path d="m5 12 5 5L20 7" />
          </svg>
        </span>
        <p className="subtitle">You&apos;re on the list.</p>
        <p className="fs-para max-w-sm font-medium text-white/75">Our training team will call you to talk through the track, the next batch dates and the fee.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative flex flex-col gap-8 rounded-3xl border border-line bg-card p-7 sm:p-9">
      <FormGuard action="training" />
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id={f("name")} label="Full name" />
        <Field id={f("email")} label="Email" type="email" />
        <Field id={f("phone")} label="Phone / WhatsApp" type="tel" />
        <Field id={f("org")} label="College / company" required={false} />
        <div className="sm:col-span-2">
          <Select id={f("track")} label="Batch you want to join" options={programs.map((t) => t.title)} value={track} onChange={setTrack} />
        </div>
        <div className="sm:col-span-2">
          <Select id={f("level")} label="Where are you today?" options={levels} value={level} onChange={setLevel} />
        </div>
      </div>
      <div className="relative">
        <textarea
          id={f("goal")}
          name="goal"
          rows={3}
          placeholder=" "
          className="peer w-full resize-none border-b border-white/40 bg-transparent pt-6 pb-2 text-white outline-none focus:border-white"
        />
        <label
          htmlFor={f("goal")}
          className="pointer-events-none absolute top-1 left-0 text-xs text-white/70 transition-[transform,color,font-size] peer-placeholder-shown:translate-y-4 peer-placeholder-shown:text-[15px] peer-focus:translate-y-0 peer-focus:text-xs"
        >
          What do you want to build or become? (optional)
        </label>
      </div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs font-medium text-white/80">No payment now. We call you first.</span>
        <button type="submit" disabled={sending} className="swap-btn primary justify-center disabled:opacity-60">
          <span className="swap-txt">
            <span>{sending ? "Sending..." : "Reserve My Seat"}</span>
            <span aria-hidden>{sending ? "Sending..." : "Reserve My Seat"}</span>
          </span>
        </button>
      </div>
      {error && (
        <p role="alert" className="anim-fade-up rounded-xl border border-[#ff4246]/40 bg-[#ff4246]/15 px-4 py-3 text-sm text-white">
          {error}
        </p>
      )}
    </form>
  );
}
