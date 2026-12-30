import { ReactNode } from "react";

const YELLOW = "#ffc52b";
const CORAL = "#ff9a85";

// Orthogonal trefoil on a 5 x 5 grid: every upright passes over every level run.
const col = (i: number) => 52 + i * 34;
const row = (i: number) => 34 + i * 28;
const TREFOIL =
  `M${col(0)} ${row(0)}V${row(2)}H${col(2)}V${row(4)}H${col(4)}V${row(1)}` +
  `H${col(1)}V${row(3)}H${col(3)}V${row(0)}Z`;
const CROSSINGS = [[1, 2], [2, 3], [3, 1]];

const drawings: Record<"paths" | "trefoil" | "network" | "candles", ReactNode> = {
  paths: (
    <>
      <path d="M28 104l20 14 18-8 20 22 22-10 20 18 22-12 22 16 40 2" stroke={CORAL} />
      <path d="M28 104l22-4 20 14 20-22 24 8 22-20 24 14 20-16 32 6" stroke={YELLOW} />
      <path d="M28 104l20-16 18 10 22-32 20 14 24-34 22 14 22-26 36 8" />
    </>
  ),
  trefoil: (
    <>
      <path d={TREFOIL} stroke={YELLOW} />
      {CROSSINGS.map(([c, r]) => (
        <g key={c} strokeLinecap="butt">
          <path
            d={`M${col(c)} ${row(r) - 12}v24`}
            strokeWidth="22"
            className="stroke-[#7d1a0b] transition-colors duration-200 group-hover:stroke-ink"
          />
          <path d={`M${col(c)} ${row(r) - 13}v26`} stroke={YELLOW} />
        </g>
      ))}
    </>
  ),
  network: (
    <>
      <path d="M120 90L56 48M120 90l66-46M120 90l-60 48M120 90l68 44M56 48l4 90M186 44l2 90" />
      <g stroke="none" fill={YELLOW}>
        <circle cx="56" cy="48" r="15" />
        <circle cx="186" cy="44" r="15" />
        <circle cx="60" cy="138" r="15" />
        <circle cx="188" cy="134" r="15" />
      </g>
      <circle cx="120" cy="90" r="21" stroke="none" fill="#fff" />
    </>
  ),
  candles: (
    <>
      <path d="M48 82v68M84 56v74M120 72v60M156 40v72M192 24v62" strokeWidth="5" />
      <g stroke="none">
        <rect x="37" y="98" width="22" height="38" rx="6" fill={CORAL} />
        <rect x="73" y="72" width="22" height="42" rx="6" fill={YELLOW} />
        <rect x="109" y="86" width="22" height="30" rx="6" fill={CORAL} />
        <rect x="145" y="54" width="22" height="44" rx="6" fill={YELLOW} />
        <rect x="181" y="36" width="22" height="36" rx="6" fill={YELLOW} />
      </g>
    </>
  ),
};

export default function ProjectDrawing({ name, className }: { name: keyof typeof drawings; className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      aria-hidden="true"
      fill="none"
      stroke="#fff"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {drawings[name]}
    </svg>
  );
}
