import { animate, motion, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

type Variant = "up" | "left" | "right" | "zoom" | "fade" | "tilt";
const variants: Record<Variant, { hidden: object; show: object }> = {
  up: { hidden: { opacity: 0, y: 60 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -90 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 90 }, show: { opacity: 1, x: 0 } },
  zoom: { hidden: { opacity: 0, scale: 0.7 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  tilt: { hidden: { opacity: 0, y: 70, rotate: -6, scale: 0.9 }, show: { opacity: 1, y: 0, rotate: 0, scale: 1 } },
};

export function Reveal({ children, v = "up", delay = 0, dur = 1, className = "", style, as = "div" }: { children: ReactNode; v?: Variant; delay?: number; dur?: number; className?: string; style?: CSSProperties; as?: "div" | "li" | "section" | "p" | "span" }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M className={className} style={style} initial="hidden" whileInView="show" viewport={{ once: true, margin: "0px 0px -12% 0px" }} variants={variants[v] as never} transition={{ duration: dur, delay, ease }}>
      {children}
    </M>
  );
}

export type TLine = { t: string; tone: 0 | 1; ind?: number; icon?: ReactNode };
/** Big two-tone display headline, each line rising out of a mask (like the reference) */
export function Title({ lines, theme = "dark", fs = "clamp(3.4rem, 10.5vw, 11rem)", className = "", delay = 0 }: { lines: TLine[]; theme?: "dark" | "light"; fs?: string; className?: string; delay?: number }) {
  const colors = theme === "dark" ? ["#ffd400", "#ffffff"] : ["#21409a", "#083050"];
  return (
    <h2 className={`display ${className}`} style={{ ["--fs" as string]: fs }}>
      {lines.map((l, i) => (
        <motion.span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBlock: ".03em", marginInlineStart: l.ind ? `${l.ind}%` : 0 }}
          initial="h"
          whileInView="s"
          viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        >
          <motion.span
            className="inline-flex items-center gap-[.18em]"
            style={{ color: colors[l.tone] }}
            variants={{ h: { y: "115%", rotate: 3 }, s: { y: 0, rotate: 0, transition: { duration: 1.15, delay: delay + i * 0.14, ease } } }}
          >
            {l.t}
            {l.icon}
          </motion.span>
        </motion.span>
      ))}
    </h2>
  );
}

/** Element-relative scroll parallax */
export function Parallax({ children, from = 80, to = -80, className = "", style, rotate }: { children: ReactNode; from?: number; to?: number; className?: string; style?: CSSProperties; rotate?: [number, number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [from, to]);
  const r = useTransform(scrollYProgress, [0, 1], rotate || [0, 0]);
  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ y, rotate: r }}>{children}</motion.div>
    </div>
  );
}

export function Counter({ to, dur = 2.2, suffix = "", className = "" }: { to: number; dur?: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: dur, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to, dur]);
  return (
    <span ref={ref} className={className}>
      {v.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function useSectionProgress(offset: ["start start", "end end"] | ["start end", "end start"] = ["start start", "end end"]) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset });
  return { ref, p: scrollYProgress as MotionValue<number> };
}

export function Marquee({ children, reverse = false, className = "" }: { children: ReactNode; reverse?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} dir="ltr">
      <div className={`flex w-max gap-6 ${reverse ? "marquee-r" : "marquee"}`}>
        <div className="flex gap-6 shrink-0">{children}</div>
        <div className="flex gap-6 shrink-0" aria-hidden>{children}</div>
      </div>
    </div>
  );
}
