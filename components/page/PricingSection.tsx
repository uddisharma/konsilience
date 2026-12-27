import BookCallButton from "@/components/BookCallButton";
import { LineReveal } from "@/components/ui/Reveal";
import { aed, currentOffer, dayLabel, offerPrice, usd } from "@/lib/pricing";
import { getPricing } from "@/lib/server/pricing";
import { siteConfig } from "@/site.config";

/** The package prices from /admin/pricing, with today's offer if one is running. Renders nothing until published. */
export default async function PricingSection({ placement }: { readonly placement: string }) {
  const p = await getPricing();
  if (!p.published) return null;
  const offer = currentOffer(p);

  return (
    <section id="pricing" className="sec av-sec scroll-mt-24" aria-labelledby="pricing-title">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div id="pricing-title">
            <LineReveal className="av-h2 text-[var(--av-t1)]" lines={["What it costs", "to launch"]} />
          </div>
          {offer && (
            <p className="rounded-full border border-[var(--av-line)] px-4 py-2 text-sm text-[var(--av-t1)]">
              {offer.label}: {offer.percent}% off until {dayLabel(offer.endsAt)}
            </p>
          )}
        </div>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {p.packages.map((pkg) => {
            const price = offerPrice(pkg, offer);
            const cut = price !== pkg.priceUsd;
            return (
              <li key={pkg.id} className={`flex flex-col rounded-3xl border p-7 ${pkg.id === "growth" ? "border-primary" : "border-[var(--av-line)]"}`}>
                <h3 className="av-h3 text-[var(--av-t1)]">{pkg.name}</h3>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  {pkg.startsFrom && <span className="text-sm text-[var(--av-t2)]">from</span>}
                  <span className="text-4xl font-medium text-[var(--av-t1)] tabular-nums">{usd(price)}</span>
                  {cut && <span className="text-base text-[var(--av-t3)] tabular-nums"><span className="sr-only">Standard price </span><span className="line-through">{usd(pkg.priceUsd)}</span></span>}
                </p>
                <p className="mt-1 text-sm text-[var(--av-t2)] tabular-nums">
                  {aed(price, p.aedPerUsd)} one-time{pkg.monthlyUsd != null ? `, then ${usd(pkg.monthlyUsd)} a month` : ""}
                </p>
                <p className="mt-4 text-sm text-[var(--av-t2)]">{pkg.timeline}</p>
                <ul className="mt-6 space-y-2 border-t border-[var(--av-line)] pt-6 text-[15px] leading-relaxed text-[var(--av-t2)]">
                  {pkg.includes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <BookCallButton placement={`${placement}_pricing`} url={siteConfig.booking.calendlyIntroUrl}>Get a quote</BookCallButton>
          <p className="text-sm text-[var(--av-t3)]">Prices in US dollars, before tax. The final quote follows a call about your market.</p>
        </div>
      </div>
    </section>
  );
}
