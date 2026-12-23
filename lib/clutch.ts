// Our Clutch rating, read from Clutch itself so the site never shows a number Clutch doesn't.
// Source: the review widget Clutch serves for our profile (the same data as the badge embed).
// It is not an official Clutch API: if Clutch changes the widget, getClutchRating() returns null
// and the badge shows no number until the parsing below is updated.

export const CLUTCH_COMPANY_ID = "2735148";

const WIDGET_URL = `https://widget.clutch.co/widgets/get/1?ref_domain=www.konsilience.tech&uid=${CLUTCH_COMPANY_ID}`;
// Read once a day; the homepage is rebuilt with the new value at most once a day.
const REFRESH_SECONDS = 60 * 60 * 24;

/** The overall rating as Clutch shows it (e.g. "5.0"), or null if it can't be read or there are no reviews. */
export async function getClutchRating(): Promise<string | null> {
  try {
    const res = await fetch(WIDGET_URL, { next: { revalidate: REFRESH_SECONDS }, signal: AbortSignal.timeout(5000) });
    if (!res.ok) return null;
    const html = await res.text();
    const rating = html.match(/<span class="rating">\s*(\d\.\d)\s*<\/span>/)?.[1];
    const reviews = Number(html.match(/aria-label="(\d+) reviews?\b/)?.[1] ?? 0);
    // Only a real rating: between 1.0 and 5.0, backed by at least one review.
    if (!rating || Number(rating) < 1 || Number(rating) > 5 || reviews < 1) return null;
    return rating;
  } catch {
    return null; // Clutch unreachable or too slow: show no number rather than a guessed one
  }
}
