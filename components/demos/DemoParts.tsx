import Icon from "@/components/ui/Icon";

export function PauseButton({ paused, onClick, className }: { readonly paused: boolean; readonly onClick: () => void; readonly className: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={paused ? "Play the demo" : "Pause the demo"} className={`dm-round ${className}`}>
      <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
        {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
      </svg>
    </button>
  );
}

const STARS = [1, 2, 3, 4, 5];

export function Stars({ value, onRate }: { readonly value: number; readonly onRate: (n: number) => void }) {
  return (
    <div className="flex justify-center gap-1.5">
      {STARS.map((n) => (
        <button key={n} type="button" onClick={() => onRate(n)} aria-label={`Rate ${n} out of 5`} aria-pressed={value === n} className="dm-star" data-on={n <= value || undefined} style={{ transitionDelay: `${n * 40}ms` }}>
          <Icon name="star" className="size-7" />
        </button>
      ))}
    </div>
  );
}
