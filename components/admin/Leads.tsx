"use client";

import { useCallback, useEffect, useState } from "react";
import { batches } from "@/lib/training";
import { api, fmtDate } from "./api";
import { AutoTextarea, Button, Card, Input, Notice, Select } from "./fields";

type Status = "new" | "contacted" | "enrolled" | "lost";
type Lead = {
  id: string;
  type: string;
  formLabel: string;
  name: string;
  email: string;
  phone?: string;
  phoneDigits?: string;
  company?: string;
  track?: string;
  batch?: string;
  details: [string, string][];
  source: string;
  status: Status;
  createdAt: string;
  unsubscribed: boolean;
  unsubscribedAt?: string;
  zohoLeadId?: string;
  sent: Record<string, string>;
  notes?: string;
  statusChangedAt?: string;
  statusChangedBy?: string;
};
type ListResponse = { leads: Lead[]; total: number; counts: Record<Status, number> };

const REFRESH_MS = 60_000;

const STATUS: Record<Status, { label: string; cls: string; hint: string }> = {
  new: { label: "New", cls: "bg-primary/20 text-primary", hint: "Nobody has spoken to them yet." },
  contacted: { label: "Contacted", cls: "bg-amber-500/20 text-amber-300", hint: "Stops the day-2 \"did we reach you?\" message." },
  enrolled: { label: "Enrolled", cls: "bg-green-500/20 text-green-300", hint: "Stops every follow-up." },
  lost: { label: "Lost", cls: "bg-white/10 text-muted", hint: "Not interested or not reachable. Stops every follow-up." },
};
const STATUSES = Object.keys(STATUS) as Status[];

const FORM_TYPES: [string, string][] = [
  ["", "Any form"],
  ["training", "Training enquiry"],
  ["contact", "Contact / Talk to us"],
  ["audit", "Free SEO audit"],
  ["design_partner", "Trasys design partner"],
  ["application", "Job application"],
  ["newsletter", "Newsletter"],
];

const MESSAGE_LABELS: Record<string, string> = {
  confirmEmail: "Confirmation email",
  confirmWhatsapp: "Confirmation WhatsApp",
  day2: "Day 2: did we reach you?",
  day5: "Day 5: roadmap",
  seatsClosing: "Seats closing",
};

function Badge({ status }: { status: Status }) {
  return <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap ${STATUS[status].cls}`}>{STATUS[status].label}</span>;
}

export default function Leads() {
  const [status, setStatus] = useState<Status | "">("");
  const [type, setType] = useState("");
  const [batch, setBatch] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [q, setQ] = useState("");
  const [data, setData] = useState<ListResponse | null>(null);
  const [error, setError] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(
    (signal?: AbortSignal) => {
      const sp = new URLSearchParams({ ...(status && { status }), ...(type && { type }), ...(batch && { batch }), ...(from && { from }), ...(to && { to }), ...(q && { q }) });
      return api<ListResponse>(`/api/admin/leads?${sp}`, { signal })
        .then((d) => {
          setData(d);
          setError("");
        })
        .catch((e) => e.name !== "AbortError" && setError(e.message));
    },
    [status, type, batch, from, to, q],
  );

  useEffect(() => {
    const ctl = new AbortController();
    const t = setTimeout(() => load(ctl.signal), 200);
    const timer = setInterval(() => load(), REFRESH_MS);
    return () => {
      clearTimeout(t);
      clearInterval(timer);
      ctl.abort();
    };
  }, [load]);

  const open = data?.leads.find((l) => l.id === openId) ?? null;
  const replace = (lead: Lead) => {
    setData((d) => (d ? { ...d, leads: d.leads.map((l) => (l.id === lead.id ? lead : l)) } : d));
    window.dispatchEvent(new Event("leads:changed"));
    void load();
  };
  const allCount = data ? STATUSES.reduce((n, s) => n + data.counts[s], 0) : 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-1.5">
        {([["", "All", allCount], ...STATUSES.map((s) => [s, STATUS[s].label, data?.counts[s] ?? 0])] as [Status | "", string, number][]).map(([v, label, n]) => (
          <button
            key={v || "all"}
            type="button"
            onClick={() => setStatus(v)}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${status === v ? "border-white/40 bg-white/10 text-white" : "border-line text-white/60 hover:text-white"}`}
          >
            {label} <span className={v === "new" && n > 0 ? "ml-1 rounded-full bg-primary px-1.5 text-white" : "ml-1 text-muted"}>{n}</span>
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-2 md:flex-row md:flex-wrap">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, phone…" className="md:max-w-xs" />
        <Select value={type} onChange={setType} options={FORM_TYPES} className="md:w-48" />
        <Select value={batch} onChange={setBatch} options={[["", "Any batch"], ...batches.map((b): [string, string] => [b.slug, b.name])]} className="md:w-48" />
        <label className="flex items-center gap-2 text-xs text-muted">
          From <Input type="date" value={from} onChange={(e) => setFrom(e.target.value)} className="md:w-40" />
        </label>
        <label className="flex items-center gap-2 text-xs text-muted">
          To <Input type="date" value={to} onChange={(e) => setTo(e.target.value)} className="md:w-40" />
        </label>
        {data && <span className="self-center text-xs text-muted md:ml-auto">{data.total} leads</span>}
      </div>
      {error && <Notice tone="error">{error}</Notice>}

      <div className={`grid gap-5 ${open ? "xl:grid-cols-[1fr_420px]" : ""}`}>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-card text-xs text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Form / batch</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {!data ? (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-muted">Loading…</td>
                </tr>
              ) : data.leads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-14 text-center text-muted">No leads match these filters.</td>
                </tr>
              ) : (
                data.leads.map((l) => (
                  <tr
                    key={l.id}
                    onClick={() => setOpenId(l.id === openId ? null : l.id)}
                    className={`cursor-pointer border-t border-line/60 hover:bg-white/[.03] ${l.id === openId ? "bg-white/[.05]" : ""}`}
                  >
                    <td className="px-4 py-3 text-xs whitespace-nowrap text-muted">{fmtDate(l.createdAt)}</td>
                    <td className="px-4 py-3">
                      <span className={`font-semibold ${l.status === "new" ? "text-white" : "text-white/80"}`}>{l.name || "—"}</span>
                      <span className="block text-xs text-muted">{l.email}</span>
                    </td>
                    <td className="px-4 py-3 text-white/80">
                      {l.formLabel}
                      {l.track && <span className="block text-xs text-muted">{l.track}</span>}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-white/80">{l.phone || <span className="text-muted">—</span>}</td>
                    <td className="px-4 py-3">
                      <Badge status={l.status} />
                      {l.unsubscribed && <span className="block pt-1 text-[11px] text-muted">Unsubscribed</span>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        {open && <LeadDetail key={open.id} lead={open} onChange={replace} onClose={() => setOpenId(null)} />}
      </div>
    </div>
  );
}

function LeadDetail({ lead, onChange, onClose }: { lead: Lead; onChange: (l: Lead) => void; onClose: () => void }) {
  const [notes, setNotes] = useState(lead.notes ?? "");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: "error" | "success"; text: string } | null>(null);

  const save = async (json: { status?: Status; notes?: string }, done: string) => {
    setBusy(true);
    try {
      const r = await api<{ lead: Lead }>(`/api/admin/leads/${lead.id}`, { method: "PATCH", json });
      onChange(r.lead);
      setMsg({ tone: "success", text: done });
    } catch (e) {
      setMsg({ tone: "error", text: (e as Error).message });
    } finally {
      setBusy(false);
    }
  };

  const sent = Object.entries(lead.sent ?? {});
  return (
    <div className="xl:sticky xl:top-4 xl:self-start">
      <Card title={lead.name || lead.email}>
        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-center justify-between gap-2">
            <Badge status={lead.status} />
            <button type="button" onClick={onClose} className="text-xs text-muted hover:text-white">Close</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {lead.phone && <a href={`tel:${lead.phone}`} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-white/85 hover:border-white/40">Call {lead.phone}</a>}
            {lead.phoneDigits && (
              <a href={`https://wa.me/${lead.phoneDigits}`} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-white/85 hover:border-white/40">WhatsApp ↗</a>
            )}
            <a href={`mailto:${lead.email}`} className="rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-white/85 hover:border-white/40">Email</a>
          </div>

          <div>
            <p className="mb-1.5 text-xs font-semibold text-white/70">Mark as</p>
            <div className="flex flex-wrap gap-1.5">
              {STATUSES.map((s) => (
                <Button key={s} variant={lead.status === s ? "primary" : "outline"} className="!py-1 text-xs" disabled={busy || lead.status === s} onClick={() => save({ status: s }, `Marked ${STATUS[s].label.toLowerCase()}.`)}>
                  {STATUS[s].label}
                </Button>
              ))}
            </div>
            <p className="mt-1.5 text-[11px] text-muted">{STATUS[lead.status].hint}</p>
            {lead.statusChangedBy && <p className="text-[11px] text-muted">Changed by {lead.statusChangedBy}, {fmtDate(lead.statusChangedAt)}</p>}
          </div>

          {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}

          <table className="w-full text-left text-xs">
            <tbody>
              {[["Received", fmtDate(lead.createdAt)], ["Form", lead.formLabel], ...lead.details, ["Zoho lead", lead.zohoLeadId ?? ""]]
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <tr key={k} className="border-t border-line/60 align-top">
                    <td className="w-32 py-1.5 pr-3 font-semibold text-white/60">{k}</td>
                    <td className="py-1.5 break-words whitespace-pre-wrap text-white/85">{v}</td>
                  </tr>
                ))}
            </tbody>
          </table>

          <div>
            <p className="mb-1 text-xs font-semibold text-white/70">Messages sent</p>
            {sent.length ? (
              <ul className="text-xs text-white/80">
                {sent.map(([k, v]) => (
                  <li key={k}>
                    {MESSAGE_LABELS[k] ?? k} <span className="text-muted">· {fmtDate(v)}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted">None yet.</p>
            )}
            {lead.unsubscribed && <p className="mt-1 text-xs text-amber-300">Unsubscribed {fmtDate(lead.unsubscribedAt)}: no more follow-ups.</p>}
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold text-white/70">Notes</p>
            <AutoTextarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Call notes, fee discussed, next step…" />
            <Button variant="outline" className="w-fit !py-1 text-xs" disabled={busy || notes === (lead.notes ?? "")} onClick={() => save({ notes }, "Notes saved.")}>
              Save notes
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
