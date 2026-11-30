import { LOGOS } from "@/lib/logoData";

type K = "emblem" | "wordEN" | "lockEN" | "lockAR";
export function Logo({ kind = "lockEN", className = "", color = "currentColor", title = "Alkhazar" }: { kind?: K; className?: string; color?: string; title?: string }) {
  const l = LOGOS[kind];
  return (
    <svg viewBox={l.vb} className={className} role="img" aria-label={title} fill={color}>
      <path d={l.d} />
    </svg>
  );
}
