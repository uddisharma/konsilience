// Drawings for FoodDemo: the street, the courier on the scooter and the dishes.

function Shop({ x, awning, door }: { x: number; awning: string; door: string }) {
  return (
    <g transform={`translate(${x} 74)`}>
      <rect x="2" width="66" height="78" fill="#fff" />
      <rect x="9" y="32" width="30" height="24" rx="2" fill="#ffe3cf" /><path d="M9 44h30M24 32v24" stroke="#fff" strokeWidth="2" />
      <rect x="46" y="32" width="15" height="46" rx="2" fill={door} />
      <path d="M0 6h70v14a7 7 0 0 1-14 0 7 7 0 0 1-14 0 7 7 0 0 1-14 0 7 7 0 0 1-14 0 7 7 0 0 1-14 0Z" fill={awning} />
      <path d="M14 6v14a7 7 0 0 0 14 0V6ZM42 6v14a7 7 0 0 0 14 0V6Z" fill="#fff" opacity=".45" />
    </g>
  );
}

function Tree({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 152)`}>
      <path d="M0 0v-34" stroke="#8a5a3c" strokeWidth="5" />
      <circle cy="-44" r="18" fill="#6fae7d" /><circle cx="10" cy="-36" r="12" fill="#86c294" />
    </g>
  );
}

/** One 300-wide stretch of far skyline / near street, repeated so it can scroll forever. */
export const Skyline = ({ x }: { x: number }) => (
  <path transform={`translate(${x} 34)`} fill="#f5c9ab" d="M0 118V66h24V46h20v62h10V56h28v52h12V32h22v72h14V60h28v46h12V44h18V34h12v70h14V64h26v44h12V50h24v56h14V68h20v50Z" />
);
export const Street = ({ x }: { x: number }) => (
  <g transform={`translate(${x} 0)`}>
    <Shop x={8} awning="#ea580c" door="#9a3412" /><Tree x={104} />
    <Shop x={136} awning="#2f7d6b" door="#1f4f45" /><Tree x={236} />
    <path d="M276 152V92h-12" stroke="#4b4351" strokeWidth="3.5" fill="none" strokeLinecap="round" /><circle cx="262" cy="95" r="5" fill="#ffe08a" />
  </g>
);

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 88)`}>
      <circle r="12.5" fill="#26232b" /><circle r="7" fill="#dcd8e1" />
      <g className="fd-wheel"><circle r="12" fill="none" /><path d="M0-6.500v13M-5.6-3.200l11.2 6.400M-5.6 3.200l11.2-6.4" stroke="#8c8694" strokeWidth="1.5" /></g>
      <circle r="2" fill="#26232b" />
    </g>
  );
}

export function Rider() {
  return (
    <>
      <ellipse cx="62" cy="101" rx="58" ry="3.5" fill="#000" opacity=".25" />
      {[0, 1, 2].map((i) => <circle key={i} cx="4" cy="90" r="5" fill="#fff" className="fd-puff" style={{ animationDelay: `${-i * 0.4}s` }} />)}
      <Wheel x={28} /><Wheel x={98} />
      <g className="fd-body">
        <rect y="22" width="30" height="31" rx="4" fill="#ea580c" /><path d="M0 32v-6a4 4 0 0 1 4-4h22a4 4 0 0 1 4 4v6Z" fill="#b93c0b" /><path d="M8 46v-5.500l7-5 7 5V46Z" fill="#fff" />
        <path d="M6 53h40v5H6z" fill="#3a3540" />
        <path d="M58 60h6l4 18h13l7-31 8-1 6 23c2 5 6 7 9 11l-14 2-6 7H45c0-11-7-17-17-17Z" fill="#fff6ee" />
        <path d="M13 82c-2-3-2-5-2-8 0-9 7-15 18-15h26c5 0 7 3 8 8l1.5 9H42c-3-3-8-4-13-4-8 0-13 4-16 10Z" fill="#ea580c" />
        <path d="M83 84a15.5 15.5 0 0 1 29-3l-12-1-8 8Z" fill="#ea580c" />
        <path d="M24 58.500c0-3 2-4.5 5-4.500h24c3 0 4.5 1.5 4.5 4.500Z" fill="#26232b" />
        <path d="M92 52 86 38h-8M86 38l3-7" fill="none" stroke="#26232b" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="90" cy="28" r="4" fill="#26232b" />
        <circle cx="96" cy="54" r="4.5" fill="#ffe08a" /><path d="M100 50l34-6v24l-34-9Z" fill="#fff3b0" opacity=".35" />
        <path d="M43 52 65 57l4 21" fill="none" stroke="#2f3a56" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M64 77h11c3 0 5 2 5 6H64Z" fill="#26232b" />
        <path d="M46 26C34 26 26 22 18 27c6 1 8 4 14 6 5 2 10 1 14-2Z" fill="#ffc21a" className="fd-scarf" />
        <path d="M34 55c-1-14 2-27 9-32 6-3 14-1 16 5 1 9-3 18-4 28Z" fill="#c2410c" />
        <path d="M50 29 60 42l17-3" fill="none" stroke="#e2622b" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="78" cy="38.5" r="4" fill="#c98a63" />
        <path d="M49 16h11v8c-3 3-8 3-11 0Z" fill="#b87850" />
        <path d="M49 6h19v6l2 3-2 1c0 5-2 6-6 6h-5c-5 0-8-4-8-8Z" fill="#c98a63" />
        <path d="M60 17c2 1.5 4 1.5 6 0" stroke="#7a4630" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M41 13C40 2 47-7 57-7c9 0 14 6 14 13l-14 1.5-3 8.500c-1 3-4 4-7 3-4-1-5-3-6-6Z" fill="#ea580c" />
        <path d="M46-2c3-4 9-5 13-4" stroke="#fff" strokeOpacity=".6" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M57 6 72 4.500c1.5 3 .5 5.5-1.5 6.500L59 12.500c-2-1-3-4-2-6.500Z" fill="#26304a" opacity=".9" /><path d="M61 7l6-.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </>
  );
}

/* ---------- Dishes, each in a 64 × 64 field ---------- */
const Pizza = () => (
  <>
    <circle cx="32" cy="32" r="27" fill="#d98a3d" /><circle cx="32" cy="32" r="22.5" fill="#ffd06b" />
    {[[24, 22], [41, 25], [31, 36], [20, 38], [43, 41]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.6" fill="#d8412f" />)}
    <path d="M32 26c3-3 6-3 7 0-3 2-5 2-7 0ZM25 45c1-3 4-4 6-2-1 3-4 4-6 2ZM14 29c2-2 5-2 6 1-2 2-5 1-6-1Z" fill="#3f8f4f" />
    <path d="M32 9.5v45M9.5 32h45" stroke="#d98a3d" strokeWidth="1.2" opacity=".7" />
  </>
);
const Burger = () => (
  <>
    <path d="M8 28C8 14 19 8 32 8s24 6 24 20Z" fill="#e39a45" />
    <path d="M22 17l3-1M33 13h3M42 19l3 1M30 22h3" stroke="#fff0cf" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M6 30h52c0 6-6 7-9 3-3 5-8 5-11 0-3 5-9 5-12 0-3 5-8 5-11 0-3 4-9 3-9-3Z" fill="#5fae5b" />
    <rect x="7" y="37" width="50" height="8" rx="4" fill="#7a3f22" /><path d="M10 37h44l-8 6-6-6Z" fill="#ffc83d" />
    <path d="M8 47h48v2a8 8 0 0 1-8 8H16a8 8 0 0 1-8-8Z" fill="#e39a45" />
  </>
);
const Noodles = () => (
  <>
    <path d="M44 4 34 30M51 7 39 30" stroke="#8a4b2a" strokeWidth="3" strokeLinecap="round" />
    <path d="M12 30c0-10 9-15 20-15s20 5 20 15Z" fill="#ffd98a" />
    <path d="M16 29c2-8 9-10 14-6M24 30c1-7 10-9 15-3M35 21c6-1 11 3 12 8" stroke="#e0a648" strokeWidth="2" fill="none" />
    <circle cx="23" cy="24" r="5" fill="#fff" /><circle cx="23" cy="24" r="2.4" fill="#ffb01f" /><path d="M36 23c3-4 7-3 8 0-3 2-6 2-8 0Z" fill="#3f8f4f" />
    <path d="M6 30h52c0 14-9 25-20 27H26C15 55 6 44 6 30Z" fill="#ea580c" /><path d="M9 38h46" stroke="#fff" strokeWidth="2.5" strokeDasharray="5 4" opacity=".75" />
  </>
);
const Shake = () => (
  <>
    <path d="M38 3h9M38 3l-4 18" stroke="#ea580c" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path d="M17 22c0-9 7-13 15-13s15 4 15 13Z" fill="#fff" /><circle cx="26" cy="9" r="4" fill="#d8412f" />
    <rect x="14" y="21" width="36" height="6" rx="3" fill="#ffb7c5" />
    <path d="M16 27h32l-4 32H20Z" fill="#ff8fa6" /><path d="M18 40h28l-1.4 10H19.300Z" fill="#fff" opacity=".55" />
  </>
);

const DISH_ART = [Pizza, Burger, Noodles, Shake];

export function DishArt({ dish, className }: { readonly dish: number; readonly className: string }) {
  const Art = DISH_ART[dish];
  return <svg viewBox="0 0 64 64" className={className} aria-hidden><Art /></svg>;
}
