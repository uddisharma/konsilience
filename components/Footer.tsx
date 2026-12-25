import Link from "next/link";
import { brand, facts, footer } from "@/lib/content";
import { Logo } from "./Header";
import { OfficeDetails, OfficeMap } from "./Office";
import Icon from "./ui/Icon";
import { companyRegistrations, directoryProfiles, registeredOfficeLine, siteConfig, socialProfiles, whatsappUrl } from "@/site.config";
import CookieSettingsLink from "./consent/CookieSettingsLink";
import WhatsAppIcon from "./ui/WhatsAppIcon";
import BrandIcon from "./ui/BrandIcon";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-black">
      <div className="wrap pt-20 pb-28 lg:pb-10">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-start">
          <div className="flex max-w-md flex-col gap-6">
            <Logo />
            <p className="fs-base font-medium text-white">{brand.tagline}</p>
            <div className="flex flex-wrap gap-3">
              {[["AI-First Studio", "agent"], ["Startup Friendly", "rocket"], ["NDA on Request", "lock"]].map(([b, icon]) => (
                <span key={b} className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-semibold">
                  <Icon name={icon} className="size-4 text-primary" /> {b}
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-10">
            <div className="text-center">
              <p className="font-condensed text-4xl font-semibold">{facts.projectsDone}</p>
              <p className="mt-1 text-xs text-muted">Projects done</p>
            </div>
            <span className="h-14 w-px bg-line" />
            <div className="text-center">
              <p className="font-condensed text-4xl font-semibold">{facts.industries}</p>
              <p className="mt-1 text-xs text-muted">Industries served</p>
            </div>
            <span className="h-14 w-px bg-line" />
            <div className="text-center">
              <p className="font-condensed text-4xl font-semibold">24h</p>
              <p className="mt-1 text-xs text-muted">Response time</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-[1fr_2fr]">
          <OfficeDetails compact />
          <OfficeMap className="min-h-[260px]" />
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-14 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-[repeat(6,1fr)_1.2fr]">
          {footer.columns.map((c) => (
            <div key={c.title}>
              <p className="mb-5 text-xs font-semibold tracking-[.2em] text-muted uppercase">{c.title}</p>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="noopener noreferrer" className="u-link fs-para font-medium text-white/85 hover:text-white">{l.label}</a>
                    ) : (
                      <Link href={l.href} className="u-link fs-para font-medium text-white/85 hover:text-white">{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div data-placement="footer">
            <p className="mb-5 text-xs font-semibold tracking-[.2em] text-muted uppercase">Get in touch</p>
            <a href={`mailto:${brand.email}`} className="u-link block text-lg font-semibold">{brand.email}</a>
            <a href={`tel:${brand.phoneHref}`} className="u-link mt-2 block text-white/80">{brand.phone} (India)</a>
            <a href={`tel:${brand.usPhoneHref}`} className="u-link mt-2 block text-white/80">{brand.usPhone} (US)</a>
            {whatsappUrl && (
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-2 text-white/80 hover:text-white">
                <WhatsAppIcon className="size-4" /> <span className="u-link">WhatsApp</span>
              </a>
            )}
            <div className="mt-6 flex flex-wrap gap-2">
              {[...socialProfiles, ...directoryProfiles].map((s) => (
                <a key={s.label} target="_blank" rel="noopener noreferrer" href={s.url} aria-label={`${brand.name} on ${s.label}`} className="grid size-10 place-items-center rounded-full border border-line text-white/85 transition-all hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-white">
                  <BrandIcon name={s.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-muted md:flex-row">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
            <p className="mt-1 text-xs">{siteConfig.company.legalName} · Registered office: {registeredOfficeLine}</p>
            <p className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs md:justify-start">
              {companyRegistrations.map(([label, value]) => (
                <span key={label} className="whitespace-nowrap">{label}: {value}</span>
              ))}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            {[["Markets we serve", "/locations"], ["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Cookie Policy", "/cookie-policy"], ["Sitemap", "/sitemap"]].map(([l, h]) => (
              <Link key={h} href={h} className="hover:text-white">{l}</Link>
            ))}
            <CookieSettingsLink className="hover:text-white" />
          </div>
        </div>

        {/* Oversized faded wordmark */}
        <p aria-hidden className="mt-12 bg-gradient-to-b from-white/15 to-transparent bg-clip-text text-center text-[13.5vw] leading-[.85] font-extrabold tracking-tighter text-transparent select-none">
          {brand.name.toLowerCase()}
        </p>
      </div>
    </footer>
  );
}
