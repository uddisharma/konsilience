"use client";

import { useEffect, useRef, useState } from "react";
import { videoReviews, type VideoReview } from "@/lib/content";
import Icon from "../ui/Icon";
import Reveal, { LineReveal } from "../ui/Reveal";

// Client video reviews (lib/content.ts → videoReviews). Each card shows a still frame; pressing play
// starts that video with sound and controls, and stops whichever one was playing before.
// Nothing is downloaded until a visitor presses play. Hidden while the list is empty.

function ReviewCard({ review, playing, onPlay }: { review: VideoReview; playing: boolean; onPlay: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  const play = () => {
    const el = ref.current;
    if (!el) return;
    onPlay();
    // The file is attached only now, so nothing downloads before a visitor asks for it. Playback
    // starts inside the click itself, which is what lets browsers play it with sound.
    if (!el.getAttribute("src")) el.src = review.video;
    void el.play().catch(() => undefined);
  };
  // another card took over: stop this one
  useEffect(() => {
    if (!playing) ref.current?.pause();
  }, [playing]);

  return (
    <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-card">
      <video
        ref={ref}
        poster={review.poster}
        controls={playing}
        playsInline
        preload="none"
        aria-label={review.name ? `Video review from ${[review.name, review.role].filter(Boolean).join(", ")}` : "Client video review"}
        className="absolute inset-0 size-full object-cover"
      />
      {!playing && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.05)_35%,rgba(0,0,0,.88)_100%)]" />
          <button type="button" onClick={play} aria-label={review.name ? `Play the video review from ${review.name}` : "Play the client video review"} className="absolute inset-0 grid cursor-pointer place-items-center">
            <span className="relative grid size-16 place-items-center rounded-full bg-primary text-white transition-transform duration-300 group-hover:scale-110">
              <span className="absolute inset-0 rounded-full bg-primary" style={{ animation: "ping-soft 1.8s ease-out infinite" }} />
              <Icon name="play" className="relative size-5 fill-current" />
            </span>
          </button>
          <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-6">
            {review.quote && <p className="fs-base mb-4 leading-snug font-semibold text-white">“{review.quote}”</p>}
            {review.name && <p className="fs-base font-bold text-white">{review.name}</p>}
            {review.role && <p className="mt-0.5 text-sm font-medium text-white/65">{review.role}</p>}
          </figcaption>
        </>
      )}
    </figure>
  );
}

export default function VideoReviews() {
  const [playing, setPlaying] = useState<string | null>(null); // `video` path of the card that is playing

  if (videoReviews.length === 0) return null;

  return (
    <section className="sec bg-black">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <LineReveal className="h2" lines={["Hear It From", "Our Clients"]} />
          <p className="fs-base max-w-sm font-medium text-muted">Short videos from the people we built for, in their own words.</p>
        </div>
        {/* phones: one card at a time, swiped sideways; larger screens: centred rows, so one or two videos do not look stranded */}
        <div className="-mx-[clamp(16px,3.4vw,48px)] mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(16px,3.4vw,48px)] pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
          {videoReviews.map((review, i) => (
            <Reveal key={review.video} delay={(i % 3) * 90} className="w-[78%] shrink-0 snap-center sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)]">
              <ReviewCard review={review} playing={playing === review.video} onPlay={() => setPlaying(review.video)} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
