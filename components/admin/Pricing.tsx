"use client";

import { useEffect, useState } from "react";
import { aed, currentOffer, dayLabel, offerPrice, today, usd, type Offer, type PackageId, type Pricing as PricingData } from "@/lib/pricing";
import { api, fmtDate } from "./api";
import { Button, Card, Field, Input, Notice, Toggle } from "./fields";

const newOffer = (): Offer => {
  const start = today();
  const end = new Date(Date.now() + 14 * 864e5).toISOString().slice(0, 10);
  return { id: `offer-${Date.now().toString(36)}`, label: "", percent: 10, startsAt: start, endsAt: end, packages: ["launch", "growth"], active: true };
};

/** Base prices, seasonal offers and a live preview of what the site shows. */
export default function Pricing() {
  const [p, setP] = useState<PricingData | null>(null);
  const [msg, setMsg] = useState<{ tone: "error" | "success"; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api<{ pricing: PricingData }>("/api/admin/pricing").then((r) => setP(r.pricing)).catch((e) => setMsg({ tone: "error", text: e.message }));
  }, []);

  if (!p) return msg ? <Notice tone="error">{msg.text}</Notice> : <p className="text-sm text-muted">Loading…</p>;

  const setPkg = (i: number, patch: Partial<PricingData["packages"][number]>) => setP({ ...p, packages: p.packages.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const setOffer = (i: number, patch: Partial<Offer>) => setP({ ...p, offers: p.offers.map((x, j) => (j === i ? { ...x, ...patch } : x)) });
  const live = currentOffer(p);

  const save = async () => {
    setSaving(true);
    setMsg(null);
    try {
      const r = await api<{ pricing: PricingData }>("/api/admin/pricing", { method: "PUT", json: p });
      setP(r.pricing);
      setMsg({ tone: "success", text: "Saved. The pricing pages update within a few seconds." });
    } catch (e) {
      setMsg({ tone: "error", text: (e as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {msg && <Notice tone={msg.tone}>{msg.text}</Notice>}

      <Card title="Website">
        <div className="flex flex-col gap-3">
          <Toggle checked={p.published} onChange={(v) => setP({ ...p, published: v })} label="Show prices on the site (/app-like-uber and /app-like-talabat)" />
          <div className="max-w-xs">
            <Field label="AED per US dollar" hint="Used for the AED line under each price.">
              <Input type="number" step="0.01" min="0" value={p.aedPerUsd} onChange={(e) => setP({ ...p, aedPerUsd: Number(e.target.value) })} />
            </Field>
          </div>
          {p.updatedAt && <p className="text-xs text-muted">Last saved {fmtDate(p.updatedAt)}</p>}
        </div>
      </Card>

      <Card title="Base prices">
        <div className="grid gap-5 lg:grid-cols-3">
          {p.packages.map((pkg, i) => (
            <div key={pkg.id} className="flex flex-col gap-3 rounded-xl border border-line p-4">
              <Field label="Name">
                <Input value={pkg.name} onChange={(e) => setPkg(i, { name: e.target.value })} />
              </Field>
              <Field label="One-time price (USD)">
                <Input type="number" min="0" step="100" value={pkg.priceUsd} onChange={(e) => setPkg(i, { priceUsd: Number(e.target.value) })} />
              </Field>
              <Toggle checked={pkg.startsFrom} onChange={(v) => setPkg(i, { startsFrom: v })} label='Show as "from" price' />
              <Field label="Monthly (USD)" hint="Leave empty if it is quoted.">
                <Input type="number" min="0" step="50" value={pkg.monthlyUsd ?? ""} onChange={(e) => setPkg(i, { monthlyUsd: e.target.value === "" ? null : Number(e.target.value) })} />
              </Field>
              <Field label="Timeline">
                <Input value={pkg.timeline} onChange={(e) => setPkg(i, { timeline: e.target.value })} />
              </Field>
              <Field label="What is included" hint="One item per line.">
                <textarea
                  className="min-h-28 w-full rounded-lg border border-line bg-black/60 px-3 py-2 text-sm text-white outline-none focus:border-primary"
                  value={pkg.includes.join("\n")}
                  onChange={(e) => setPkg(i, { includes: e.target.value.split("\n").map((s) => s.trimStart()).filter((s, k, a) => s || k < a.length - 1) })}
                />
              </Field>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Offers" actions={<Button variant="outline" onClick={() => setP({ ...p, offers: [...p.offers, newOffer()] })}>Add offer</Button>}>
        <p className="mb-4 text-sm text-muted">
          An offer runs from its first day to its last day (UTC) while it is switched on. If two run at once, the bigger discount is shown. Prices are rounded down to the nearest $100.
        </p>
        {p.offers.length === 0 && <p className="text-sm text-white/60">No offers yet. Add one for an occasion, like New Year or Eid.</p>}
        <div className="flex flex-col gap-4">
          {p.offers.map((o, i) => (
            <div key={o.id} className="grid gap-3 rounded-xl border border-line p-4 md:grid-cols-[1.4fr_.6fr_.8fr_.8fr]">
              <Field label="Occasion (shown on the site)">
                <Input value={o.label} placeholder="New Year 2027" onChange={(e) => setOffer(i, { label: e.target.value })} />
              </Field>
              <Field label="Discount %">
                <Input type="number" min="1" max="90" value={o.percent} onChange={(e) => setOffer(i, { percent: Number(e.target.value) })} />
              </Field>
              <Field label="First day">
                <Input type="date" value={o.startsAt} onChange={(e) => setOffer(i, { startsAt: e.target.value })} />
              </Field>
              <Field label="Last day">
                <Input type="date" value={o.endsAt} onChange={(e) => setOffer(i, { endsAt: e.target.value })} />
              </Field>
              <div className="flex flex-wrap items-center gap-4 md:col-span-4">
                {p.packages.map((pkg) => (
                  <label key={pkg.id} className="flex items-center gap-2 text-sm text-white/80">
                    <input
                      type="checkbox"
                      checked={o.packages.includes(pkg.id)}
                      onChange={(e) => setOffer(i, { packages: e.target.checked ? [...o.packages, pkg.id] : o.packages.filter((x: PackageId) => x !== pkg.id) })}
                    />
                    {pkg.name}
                  </label>
                ))}
                <div className="ml-auto flex items-center gap-3">
                  <Toggle checked={o.active} onChange={(v) => setOffer(i, { active: v })} label="On" />
                  <Button variant="danger" onClick={() => setP({ ...p, offers: p.offers.filter((_, j) => j !== i) })}>Delete</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="What the site shows today">
        {!p.published && <p className="mb-3 text-sm text-amber-300">Prices are hidden on the site. Switch on &ldquo;Show prices on the site&rdquo; to publish them.</p>}
        <p className="mb-3 text-sm text-white/70">{live ? `Offer running: ${live.label || "untitled"}, ${live.percent}% off until ${dayLabel(live.endsAt)}.` : "No offer is running today."}</p>
        <div className="grid gap-3 md:grid-cols-3">
          {p.packages.map((pkg) => {
            const price = offerPrice(pkg, live);
            const cut = price !== pkg.priceUsd;
            return (
              <div key={pkg.id} className="rounded-xl border border-line p-4">
                <p className="text-sm font-semibold">{pkg.name}</p>
                <p className="mt-2 text-xl font-semibold tabular-nums">
                  {pkg.startsFrom && <span className="text-sm font-normal text-white/60">from </span>}
                  {usd(price)} {cut && <span className="text-sm font-normal text-white/50 line-through">{usd(pkg.priceUsd)}</span>}
                </p>
                <p className="text-xs text-white/60">{aed(price, p.aedPerUsd)}{pkg.monthlyUsd != null ? ` · then ${usd(pkg.monthlyUsd)}/month` : ""}</p>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="sticky bottom-4 flex justify-end">
        <Button variant="primary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
      </div>
    </div>
  );
}
