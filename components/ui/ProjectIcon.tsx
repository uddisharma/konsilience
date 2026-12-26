import type { ReactNode } from "react";
import { MARKS } from "./ProductLogo";

// One icon family for the case studies: a 24-unit grid, one line weight, round ends, and in each icon a
// single part in the accent colour (`k-accent`). Each shows what the product works with.
// AIVA and Trasys AI are not in the set: they show their official logos (MARKS in ProductLogo.tsx).
// Every line carries pathLength 1 so portfolio.css can draw it in.
const line = (d: string, accent = false) => <path key={d} d={d} pathLength={1} className={accent ? "k-accent" : undefined} />;
const dot = (cx: number, cy: number, r: number, accent = false) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} pathLength={1} className={accent ? "k-accent" : undefined} />;
const box = (x: number, y: number, width: number, height: number, rx: number, accent = false) => <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx={rx} pathLength={1} className={accent ? "k-accent" : undefined} />;

const ICONS: Record<string, ReactNode> = {
  // strands under a lens
  "ai-hair-intelligence-platform": [line("M6.500 3c-3 3.500-3 5.500 0 9s3 5.500 0 9"), line("M12 3c-3 3.500-3 5.500 0 9s3 5.500 0 9", true), line("M17.500 3c-3 3.500-3 5.500 0 9s3 5.500 0 9")],
  // headset
  "omnichannel-helpdesk": [line("M4 13.500V12a8 8 0 0 1 16 0v1.500"), box(3, 13, 4.5, 6, 2), box(16.5, 13, 4.5, 6, 2), line("M19 19c-.6 1.600-2.400 2.500-5 2.500", true)],
  // scales
  "legal-practice-suite": [line("M12 3v17.500M8 20.500h8M5.500 6.500h13"), line("M5.500 6.500 2.500 13.500a3.200 3.200 0 0 0 6 0Z", true), line("M18.500 6.500l-3 7a3.200 3.200 0 0 0 6 0Z")],
  // reporting line
  "enterprise-hrms": [dot(12, 6, 3, true), line("M12 9v3.500M6 16v-1.500a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2V16"), dot(6, 18.5, 2.5), dot(18, 18.5, 2.5)],
  // a job on the map
  "field-service-platform": [line("M12 21.500s7-5.800 7-11.500a7 7 0 1 0-14 0c0 5.700 7 11.500 7 11.500Z"), line("m9.200 10.200 2 2 3.600-3.800", true)],
  // buildings
  "property-management-cloud": [line("M3 21h18M5 21V10.500l6-3V21M11 21V4.500a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1V21"), line("M15 8v.01M15 12v.01M15 16v.01M8 13v.01M8 17v.01", true)],
  // tray
  "shared-inbox-help-desk": [line("M3.500 13 6.300 5.700A1.800 1.800 0 0 1 8 4.500h8a1.800 1.800 0 0 1 1.700 1.200L20.500 13v4.500a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2Z"), line("M3.500 13H8a4 4 0 0 0 8 0h4.500", true)],
  // video visit
  "browser-telehealth": [box(2.5, 5.5, 13.5, 13, 3), line("m16 10.500 5.500-3v9l-5.500-3"), line("M9.250 9.500v5M6.750 12h5", true)],
  // job sheet
  "trade-job-manager": [line("M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"), box(9, 3, 6, 4, 1.5), line("m9 14 2.200 2.200L15.200 12", true)],
  // key
  "landlord-management-app": [dot(8, 15.5, 5), line("M11.600 11.900 20 3.500"), line("m16 7.500 3 3M18.700 4.800l1.800 1.800", true)],
  // carton
  "visual-inventory-tracker": [line("M12 2.800 20 7v10l-8 4.200L4 17V7ZM4 7l8 4.300L20 7M12 11.300v9.900"), line("m8 4.900 8 4.300v3.300", true)],
  // crane
  "construction-field-reporting": [line("M7 21V3.500M4 21h6M3.500 7H20.500M7 3.500l9 3.500M7 3.500 3.500 7"), line("M17 7v5M14.500 12h5v4.500h-5Z", true)],
  // scissors
  "salon-and-spa-booking": [dot(6, 6.5, 2.75), dot(6, 17.5, 2.75), line("M8.300 16 20 6.500"), line("M8.300 8 20 17.500", true)],
  // shop front
  "zero-commission-storefronts": [line("M5 12.500V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7.500M10 21v-5h4v5"), line("M3.500 9 5.500 3.500h13l2 5.500a2.800 2.800 0 0 1-5.600.2 2.900 2.900 0 0 1-5.800 0A2.800 2.800 0 0 1 3.500 9Z", true)],
  // coach
  "bus-operator-platform": [line("M4 17V6.500a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3V17a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1ZM6 18v2.500M18 18v2.500M7.500 14.800v.01M16.500 14.800v.01"), line("M4 11.500h16", true)],
  // registration card
  "field-registration-platform": [box(2.5, 4.5, 19, 15, 3), dot(8.5, 10, 2), line("M5.500 16c.3-1.700 1.400-2.500 3-2.500s2.700.8 3 2.500"), line("M15 10h3.500M15 14h3.500", true)],
};

/** Icon of a case study, or the official logo where the product has one. Decorative: the project's name always stands next to it. */
export default function ProjectIcon({ slug, className = "size-6" }: { readonly slug: string; readonly className?: string }) {
  const mark = MARKS[slug];
  if (mark) {
    return (
      <span className={`grid place-items-center rounded-[26%] text-white ring-1 ring-white/20 ${className}`} style={{ background: mark.tile }} aria-hidden>
        <svg viewBox={mark.viewBox} fill="currentColor" stroke={mark.round ? "currentColor" : undefined} strokeWidth={mark.round} strokeLinejoin="round" className="size-[60%]"><path d={mark.path} /></svg>
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={`project-icon ${className}`} aria-hidden>
      {ICONS[slug] ?? ICONS["trade-job-manager"]}
    </svg>
  );
}
