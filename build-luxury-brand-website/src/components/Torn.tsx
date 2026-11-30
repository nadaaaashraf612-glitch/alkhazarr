import { useMemo, type CSSProperties, type ReactNode } from "react";
import { blobPolygon, paperPolygon, tornPath } from "@/lib/shapes";

/** Ragged paper edge that sits on the top or bottom edge of a section. */
export function TornEdge({ pos = "bottom", color = "#f2f1f0", edge = "#9db1e8", seed = 1, className = "", z = 10 }: { pos?: "top" | "bottom"; color?: string; edge?: string; seed?: number; className?: string; z?: number }) {
  const d1 = useMemo(() => tornPath(seed, 0), [seed]);
  const d2 = useMemo(() => tornPath(seed, 11), [seed]);
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      aria-hidden
      className={`absolute left-0 w-full h-[56px] sm:h-[84px] lg:h-[120px] pointer-events-none ${className}`}
      style={{ [pos]: -1, transform: pos === "top" ? "scaleY(-1)" : undefined, zIndex: z } as CSSProperties}
    >
      <path d={d2} fill={edge} />
      <path d={d1} fill={color} />
    </svg>
  );
}

/** Torn note — small ragged piece of paper with text. */
export function TornNote({ children, seed = 3, bg = "#f2f1f0", color = "#083050", rotate = -3, className = "", style }: { children: ReactNode; seed?: number; bg?: string; color?: string; rotate?: number; className?: string; style?: CSSProperties }) {
  const clip = useMemo(() => paperPolygon(seed), [seed]);
  return (
    <div className={className} style={{ transform: `rotate(${rotate}deg)`, filter: "drop-shadow(0 10px 14px rgba(3,20,50,.28))", ...style }}>
      <div style={{ clipPath: clip, background: bg, color }} className="relative px-7 py-6 grain">
        <div className="relative z-[2]">{children}</div>
      </div>
    </div>
  );
}

/** Organic torn-out photo with a white paper rim. */
export function Blob({ src, seed = 1, className = "", alt = "", rim = "#ffffff", pos = "50% 50%", children, round = false, float = false, shadow = true }: { src?: string; seed?: number; className?: string; alt?: string; rim?: string; pos?: string; children?: ReactNode; round?: boolean; float?: boolean; shadow?: boolean }) {
  const outer = useMemo(() => blobPolygon(seed, 64, 0.02, 1), [seed]);
  const inner = useMemo(() => blobPolygon(seed, 64, 0.012, 0.9), [seed]);
  return (
    <div className={`relative ${float ? "anim-bob" : ""} ${className}`} style={{ filter: shadow ? "drop-shadow(0 14px 22px rgba(3,20,50,.3))" : undefined, ["--r" as string]: `${(seed % 5) - 2}deg` }}>
      <div className="absolute inset-0" style={{ clipPath: round ? undefined : outer, borderRadius: round ? "50%" : undefined, background: rim }} />
      <div className="absolute overflow-hidden" style={{ inset: round ? "4%" : 0, clipPath: round ? undefined : inner, borderRadius: round ? "50%" : undefined }}>
        {src && <img src={src} alt={alt} className="w-full h-full object-cover" style={{ objectPosition: pos }} loading="lazy" />}
        {children}
      </div>
    </div>
  );
}
