import { useMemo } from "react";
import { rng } from "@/lib/shapes";
import { Logo } from "./Logo";

export function Bubbles({ n = 14, seed = 4, className = "" }: { n?: number; seed?: number; className?: string }) {
  const items = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, () => ({ l: r() * 100, s: 8 + r() * 46, d: 9 + r() * 14, de: -r() * 20 }));
  }, [n, seed]);
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden>
      {items.map((b, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${b.l}%`, bottom: -80, width: b.s, height: b.s, animation: `rise ${b.d}s linear ${b.de}s infinite`,
            background: "radial-gradient(circle at 30% 28%, rgba(255,255,255,.55), rgba(255,255,255,.08) 55%, rgba(255,255,255,.02))",
            border: "1px solid rgba(255,255,255,.35)",
          }}
        />
      ))}
    </div>
  );
}

export function Kelp({ className = "", color = "#2f57b8", color2 = "#5b7fd6", flip = false, strands = 4 }: { className?: string; color?: string; color2?: string; flip?: boolean; strands?: number }) {
  const paths = [
    "M60 400 C 20 330, 100 280, 55 210 C 20 150, 90 110, 62 30",
    "M90 400 C 130 320, 50 270, 100 200 C 140 140, 70 90, 108 20",
    "M30 400 C -10 340, 60 300, 25 240 C 0 190, 40 150, 22 100",
    "M118 400 C 150 340, 100 300, 135 250 C 160 200, 120 170, 140 120",
  ].slice(0, strands);
  return (
    <svg viewBox="0 0 180 400" className={`${className} anim-sway`} style={{ transform: flip ? "scaleX(-1)" : undefined }} aria-hidden>
      {paths.map((p, i) => (
        <g key={i}>
          <path d={p} fill="none" stroke={i % 2 ? color2 : color} strokeWidth={13 - i * 1.5} strokeLinecap="round" />
          <path d={p} fill="none" stroke="rgba(255,255,255,.22)" strokeWidth={2} strokeLinecap="round" strokeDasharray="2 14" />
        </g>
      ))}
    </svg>
  );
}

export function FishSVG({ className = "", color = "#ffd400", width }: { className?: string; color?: string; width?: number }) {
  return (
    <svg viewBox="0 0 90 44" className={className} style={width ? { width } : undefined} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 22 C 18 2, 46 2, 62 22 C 46 42, 18 42, 4 22 Z" />
      <path d="M62 22 L84 6 L80 22 L84 38 Z" />
      <circle cx="18" cy="19" r="2" fill={color} stroke="none" />
      <path d="M32 12 C 38 20, 38 26, 32 33 M44 12 C 50 20, 50 26, 44 31" strokeWidth="1.6" />
    </svg>
  );
}

export function Shoal({ className = "", color = "#ffd400", n = 5, seed = 2, reverse = false }: { className?: string; color?: string; n?: number; seed?: number; reverse?: boolean }) {
  const items = useMemo(() => {
    const r = rng(seed);
    return Array.from({ length: n }, (_, i) => ({ top: r() * 100, size: 26 + r() * 40, dur: 26 + r() * 30, del: -r() * 40, o: 0.35 + r() * 0.5, i }));
  }, [n, seed]);
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden>
      {items.map((f, i) => (
        <div key={i} className="absolute left-0" style={{ top: `${f.top}%`, animation: `${reverse ? "swim-r" : "swim"} ${f.dur}s linear ${f.del}s infinite`, opacity: f.o }}>
          <div style={{ animation: "wob 3s ease-in-out infinite", animationDelay: `${i * 0.4}s` }}>
            <FishSVG color={color} width={f.size} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function WaveLines({ className = "", color = "#21409a", lines = 3, width = 6 }: { className?: string; color?: string; lines?: number; width?: number }) {
  return (
    <svg viewBox="0 0 400 60" preserveAspectRatio="none" className={className} aria-hidden fill="none" stroke={color} strokeWidth={width} strokeLinecap="round">
      {Array.from({ length: lines }, (_, i) => (
        <path key={i} d={`M0 ${12 + i * 17} Q 50 ${i % 2 ? 4 + i * 17 : 20 + i * 17} 100 ${12 + i * 17} T 200 ${12 + i * 17} T 300 ${12 + i * 17} T 400 ${12 + i * 17}`} pathLength={1} strokeDasharray="1" strokeDashoffset="1" style={{ animation: `dash 1.8s ${i * 0.25}s ease-out forwards` }} />
      ))}
    </svg>
  );
}

export function Emblem({ className = "", color = "#ffd400" }: { className?: string; color?: string }) {
  return <Logo kind="emblem" className={className} color={color} />;
}
