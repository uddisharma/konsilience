import type { Product } from "@/lib/products";
import Icon from "./Icon";

// The products' own marks, taken from their websites: trasys.dev (favicon colours, symbol traced from the
// logo) and aiva.konsilience.tech (site logo). White on the brand's tile colour.
export const MARKS: Record<string, { tile: string; viewBox: string; path: string; round?: number }> = {
  "trasys-ai": {
    tile: "#28ab87",
    viewBox: "0 0 24 24",
    path: "M2.09 1.64L1.64 1.78L1.34 2.02L1.13 2.35L1.03 2.88L1.03 13.2L1.14 14.37L1.4 15.5L1.82 16.59L2.31 17.57L3.1 18.78L3.63 19.42L4.13 19.92L4.62 20.34L5.41 20.9L6.65 21.54L7.55 21.87L8.27 22.07L9.82 22.33L13.66 22.34L14 22.23L14.28 22.02L14.46 21.79L14.61 21.38L14.64 18.7L14.53 18.21L14.35 17.91L14.07 17.67L13.66 17.52L10.38 17.47L9.4 17.28L8.57 16.94L8.2 16.72L7.67 16.3L6.98 15.5L6.49 14.63L6.19 13.65L6.07 12.56L6.11 11.88L6.23 11.47L6.46 11.12L6.73 10.93L7.14 10.78L9.17 10.73L9.63 10.54L9.9 10.26L10.09 9.89L10.81 7.51L10.84 7.06L10.74 6.72L10.46 6.41L10.12 6.26L9.85 6.22L7.25 6.21L6.88 6.13L6.5 5.91L6.27 5.63L6.11 5.14L6.05 2.54L5.9 2.17L5.56 1.81L5.22 1.66L4.88 1.61ZM13.96 5.67L13.39 5.88L13.1 6.12L12.89 6.38L13.51 6.56L13.96 6.78L14.28 7.02L14.65 7.44L16.38 10.6L17.23 12.26L17.39 12.47L17.73 12.75L18.18 12.95L18.59 13.03L19.23 12.99L19.8 12.76L20.18 12.37L22.07 8.8L22.82 7.33L22.97 6.95L22.98 6.46L22.81 6.08L22.43 5.77L21.98 5.65ZM13.02 9.55L12.57 9.65L12.11 9.96L11.83 10.38L11.72 10.87L11.8 11.36L12.08 11.8L12.49 12.12L12.98 12.25L13.47 12.2L13.99 11.92L14.34 11.47L14.46 10.94L14.35 10.38L14.2 10.11L13.99 9.89L13.51 9.61Z",
  },
  aiva: {
    tile: "#0b0b0b",
    viewBox: "7.5 8 24 24",
    path: "M9 17.5a1.5 1.5 0 0 1 3 0v5a1.5 1.5 0 0 1-3 0ZM15 13.5a1.5 1.5 0 0 1 3 0v13a1.5 1.5 0 0 1-3 0ZM21 9.5a1.5 1.5 0 0 1 3 0v21a1.5 1.5 0 0 1-3 0ZM27 15.5a1.5 1.5 0 0 1 3 0v9a1.5 1.5 0 0 1-3 0Z",
  },
  // Our own marks, drawn for the apps. "round" softens the corners with a stroke the same colour as the fill.
  // Gliden: a navigation arrow, the trip moving forward.
  "ride-hailing-app": {
    tile: "#1a69fd",
    viewBox: "0 0 24 24",
    round: 1.6,
    path: "M12 3.8 19 20.2 12 16.6 5 20.2Z",
  },
  // Kitcho: a bowl with three wisps of steam.
  "delivery-app": {
    tile: "#c92235",
    viewBox: "0 0 24 24",
    path: "M3.5 12.5h17c0 4.400-3.800 7.500-8.500 7.500S3.500 16.900 3.500 12.500ZM6.500 5.500a1 1 0 0 1 2 0v3.500a1 1 0 0 1-2 0ZM11 3.500a1 1 0 0 1 2 0v5.500a1 1 0 0 1-2 0ZM15.500 5.500a1 1 0 0 1 2 0v3.500a1 1 0 0 1-2 0Z",
  },
};

/** Logo tile of a product. Products without a brand mark yet show their icon on the accent colour. */
export default function ProductLogo({ product: p, className = "size-9 rounded-[10px]" }: { readonly product: Product; readonly className?: string }) {
  const mark = MARKS[p.slug];
  return (
    <span className={`grid shrink-0 place-items-center text-white ${className}`} style={{ background: mark?.tile ?? p.accent }} aria-hidden>
      {mark ? (
        <svg viewBox={mark.viewBox} fill="currentColor" stroke={mark.round ? "currentColor" : undefined} strokeWidth={mark.round} strokeLinejoin="round" className="size-[60%]"><path d={mark.path} /></svg>
      ) : (
        <Icon name={p.icon} className="size-[55%]" />
      )}
    </span>
  );
}
