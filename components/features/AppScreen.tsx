"use client";

import { useEffect, useRef, useState } from "react";

// One feature of an app, shown on a phone: the real app screen plays its moment once when scrolled to, stops on
// the finished screen, and replays when pointed at. With reduced motion only the finished screen is shown.
// Image width/height are the files' own sizes (clips 424x914; the scrolling still 510x1486 with a 510x58 status bar).
// Screens are cut from the product films (public/gliden-…-v8.mp4, public/kitcho-…-v8.mp4).

const REDUCED = "(prefers-reduced-motion: reduce)";
const LOAD_MARGIN = "600px 0px"; // start loading a little before the card arrives
const IN_VIEW = 0.5;

type Props = {
  readonly src: string; // path under /app-screens, without the extension
  readonly alt: string;
  readonly scroll?: boolean; // a tall still that scrolls down and back, in place of a clip
};

export default function AppScreen({ src, alt, scroll = false }: Props) {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [plays, setPlays] = useState(0);
  const [resting, setResting] = useState(false);
  const path = `/app-screens/${src}`;

  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia(REDUCED).matches) return;
    const load = new IntersectionObserver(([e]) => e.isIntersecting && (setNear(true), load.disconnect()), { rootMargin: LOAD_MARGIN });
    const play = new IntersectionObserver(([e]) => e.isIntersecting && (setPlays(1), play.disconnect()), { threshold: IN_VIEW });
    load.observe(el);
    play.observe(el);
    return () => {
      load.disconnect();
      play.disconnect();
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!plays || !v) return;
    v.currentTime = 0;
    v.play().catch(() => setResting(true)); // autoplay refused: the still underneath stays
  }, [plays]);

  const replay = () => {
    if (!resting) return;
    setResting(false);
    setPlays((n) => n + 1);
  };

  return (
    <div ref={stage} role="img" aria-label={alt} className="ap" onPointerEnter={(e) => e.pointerType === "mouse" && replay()}>
      <div className="ap-phone" data-on={plays > 0 || undefined}>
        <div className="ap-screen">
          {scroll ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- already sized for this one place */}
              <img key={plays} src={`${path}.webp`} alt="" width={510} height={1486} loading="lazy" className="ap-tall" data-play={plays > 0 || undefined} onAnimationEnd={() => setResting(true)} />
              {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
              <img src={`${path}-status.webp`} alt="" width={510} height={58} loading="lazy" className="ap-status" />
              <span className="ap-home" />
            </>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
              <img src={`${path}.webp`} alt="" width={424} height={914} loading="lazy" />
              {near && <video ref={video} src={`${path}.mp4`} muted playsInline preload="auto" onEnded={() => setResting(true)} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
