import { useMemo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { paperPolygon } from "@/lib/shapes";
import { Blob, TornEdge, TornNote } from "./Torn";
import { Bubbles, Emblem, Kelp, Shoal } from "./Decor";
import { Parallax, Reveal, Title, type TLine } from "./Motion";
import { useLang } from "@/lib/i18n";

export function BtnTorn({ to, children, bg = "#ffd400", color = "#083050", seed = 8, onClick }: { to?: string; children: ReactNode; bg?: string; color?: string; seed?: number; onClick?: () => void }) {
  const clip = useMemo(() => paperPolygon(seed, 9, 5), [seed]);
  const inner = (
    <span className="btn-torn" style={{ clipPath: clip, background: bg, color }}>
      {children}
      <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="2" className="rtl:-scale-x-100"><path d="M0 7h20M14 1l6 6-6 6" /></svg>
    </span>
  );
  const w = { filter: "drop-shadow(0 8px 12px rgba(3,20,50,.3))", display: "inline-block" };
  return to ? (
    <Link to={to} style={w}>{inner}</Link>
  ) : (
    <button onClick={onClick} style={w}>{inner}</button>
  );
}

export function PageHero({ lines, eyebrow, sub, img, seed = 3, note, edge = "#f2f1f0", imgSeed = 4 }: { lines: TLine[]; eyebrow: string; sub: string; img?: string; seed?: number; note?: ReactNode; edge?: string; imgSeed?: number }) {
  return (
    <section className="sea relative min-h-[88vh] pt-36 md:pt-44 pb-40 overflow-hidden text-white">
      <Bubbles n={12} seed={seed} />
      <Shoal n={4} seed={seed + 1} />
      <Kelp className="absolute bottom-0 start-[-20px] h-[42%] max-h-[340px] opacity-60 pointer-events-none" strands={3} />
      <Kelp className="absolute bottom-0 end-[-10px] h-[36%] max-h-[300px] opacity-60 pointer-events-none" flip strands={4} color="#3b63c4" color2="#7c9ae6" />
      <Parallax from={0} to={-140} className="absolute -top-10 end-[-5%] w-[46vw] max-w-[640px] pointer-events-none">
        <Emblem className="w-full anim-spin opacity-[.07]" color="#ffffff" />
      </Parallax>
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-14 grid lg:grid-cols-[1.5fr_1fr] gap-10 items-center">
        <div>
          <Reveal v="fade"><div className="eyebrow text-sun mb-6">{eyebrow}</div></Reveal>
          <Title lines={lines} theme="dark" delay={0.2} fs="clamp(3.6rem, 10vw, 10.5rem)" />
          <Reveal delay={0.7}><p className="lead max-w-xl mt-8 text-white/85">{sub}</p></Reveal>
        </div>
        {img && (
          <Reveal v="zoom" delay={0.5} className="justify-self-center w-full max-w-[460px]">
            <Parallax from={30} to={-50}>
              <Blob src={img} seed={imgSeed} float className="aspect-[1/1.05] w-full" />
              {note && <TornNote className="absolute -bottom-6 -start-4 md:-start-14 max-w-[230px]" seed={seed + 5} rotate={-5}>{note}</TornNote>}
            </Parallax>
          </Reveal>
        )}
      </div>
      <TornEdge pos="bottom" color={edge} edge="#9db1e8" seed={seed + 20} />
    </section>
  );
}

export function SectionHead({ eyebrow, lines, theme = "light", sub, className = "" }: { eyebrow?: string; lines: TLine[]; theme?: "light" | "dark"; sub?: string; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <Reveal v="fade"><div className={`eyebrow mb-5 ${theme === "dark" ? "text-sun" : "text-brand"}`}>{eyebrow}</div></Reveal>}
      <Title lines={lines} theme={theme} fs="clamp(2.8rem, 7.5vw, 7rem)" />
      {sub && <Reveal delay={0.3}><p className={`lead max-w-2xl mt-6 ${theme === "dark" ? "text-white/80" : "text-navy/80"}`}>{sub}</p></Reveal>}
    </div>
  );
}

export function CTA() {
  const { t } = useLang();
  return (
    <section className="relative bg-paper grain pt-24 pb-52 md:pb-64 overflow-hidden">
      <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="light" fs="clamp(3rem, 9vw, 9rem)" lines={[{ t: t("If you want", "إذا أردت أن"), tone: 1 }, { t: t("to know more", "تعرف المزيد"), tone: 0, ind: 7 }, { t: t("about Alkhazar", "عن الخزر"), tone: 1, ind: 14 }]} />
        <Reveal delay={0.4} className="mt-12 flex flex-wrap gap-6 items-center">
          <BtnTorn to="/contact">{t("Contact us", "تواصل معنا")}</BtnTorn>
          <BtnTorn to="/products" bg="#21409a" color="#ffffff" seed={12}>{t("Browse products", "تصفح المنتجات")}</BtnTorn>
        </Reveal>
      </div>
      <Parallax from={80} to={-60} className="absolute top-10 end-[4%] w-[190px] md:w-[300px] pointer-events-none opacity-90">
        <Emblem className="w-full anim-bob" color="#21409a" />
      </Parallax>
    </section>
  );
}

const P: Record<string, string> = {
  plane: "M2 14l20-8 6-4 2 2-4 6 4 12-2 2-8-10-8 4-2 4-2-2 2-6-6-2z",
  truck: "M2 8h18v14H2zM20 12h6l4 4v6H20zM8 24a3 3 0 106 0 3 3 0 00-6 0zM22 24a3 3 0 106 0 3 3 0 00-6 0z",
  snow: "M16 2v28M4 9l24 14M4 23L28 9M12 4l4 3 4-3M12 28l4-3 4 3",
  box: "M3 9l13-6 13 6v14l-13 6-13-6zM3 9l13 6 13-6M16 15v14",
  shield: "M16 2l12 4v9c0 8-5 13-12 15C9 28 4 23 4 15V6zM10 16l4 4 8-8",
  fish: "M3 16c6-9 16-9 22 0-6 9-16 9-22 0zM25 16l5-6v12zM9 14h.1",
  eye: "M2 16c5-8 23-8 28 0-5 8-23 8-28 0zM16 16m-4 0a4 4 0 108 0 4 4 0 10-8 0",
  target: "M16 3a13 13 0 100 26 13 13 0 000-26zM16 9a7 7 0 100 14 7 7 0 000-14zM16 15a1 1 0 100 2",
  globe: "M16 3a13 13 0 100 26 13 13 0 000-26zM3 16h26M16 3c-6 7-6 19 0 26M16 3c6 7 6 19 0 26",
  knife: "M4 28L22 4c4 6 4 12 0 18zM4 28l6-3",
  leaf: "M6 26C4 12 14 4 28 4c0 14-8 22-20 22zM6 26L18 14",
  people: "M11 14a4 4 0 100-8 4 4 0 000 8zM3 26c0-6 4-9 8-9s8 3 8 9M22 13a3 3 0 100-6 3 3 0 000 6zM22 17c4 0 7 3 7 8",
};
export function Icon({ name, className = "w-12 h-12", stroke = "#21409a", accent = "#ffd400" }: { name: keyof typeof P | string; className?: string; stroke?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="16" r="15" stroke={accent} strokeWidth="1.2" strokeDasharray="2 3" opacity=".9" />
      <path d={P[name] || P.fish} stroke={stroke} transform="translate(2 2) scale(.875)" />
    </svg>
  );
}

export function Float({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} animate={{ y: [0, -12, 0], rotate: [-1.5, 1.5, -1.5] }} transition={{ duration: 6 + delay, repeat: Infinity, ease: "easeInOut", delay }}>
      {children}
    </motion.div>
  );
}
