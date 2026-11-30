import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import { Logo } from "./Logo";
import { TornEdge } from "./Torn";
import { Bubbles, Kelp } from "./Decor";
import { Title } from "./Motion";
import { cats } from "@/lib/data";

export const NAV = [
  { to: "/", en: "Home", ar: "الرئيسية" },
  { to: "/about", en: "About Us", ar: "من نحن" },
  { to: "/products", en: "Products", ar: "المنتجات" },
  { to: "/services", en: "Services", ar: "الخدمات" },
  { to: "/factory", en: "Our Factory", ar: "مصنعنا" },
  { to: "/quality", en: "Quality & Certificates", ar: "الجودة والشهادات" },
  { to: "/media", en: "Clients & Events", ar: "العملاء والفعاليات" },
  { to: "/contact", en: "Contact Us", ar: "تواصل معنا" },
];

const lenis = () => (window as unknown as { __lenis?: { stop: () => void; start: () => void; scrollTo: (n: number, o?: object) => void } }).__lenis;

export function Progress() {
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return <motion.div className="fixed top-0 inset-x-0 h-[3px] bg-sun origin-left z-[70]" style={{ scaleX: sx }} />;
}

function LangToggle({ light }: { light: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <button onClick={() => setLang(lang === "ar" ? "en" : "ar")} aria-label="Switch language" className={`h-11 px-4 rounded-full text-sm tracking-wider flex items-center gap-2 transition-colors ${light ? "bg-white/90 text-navy" : "bg-white/10 text-white backdrop-blur border border-white/30"}`}>
      <span className={lang === "ar" ? (light ? "font-bold text-brand" : "font-bold text-sun") : "opacity-60"} style={{ fontFamily: "AKSomar" }}>عربي</span>
      <span className="opacity-30">|</span>
      <span className={lang === "en" ? (light ? "font-bold text-brand" : "font-bold text-sun") : "opacity-60"}>EN</span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, rtl, t } = useLang();
  const loc = useLocation();
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 70);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [loc.pathname]);
  useEffect(() => {
    const l = lenis();
    if (open) l?.stop(); else l?.start();
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-[60] flex items-center justify-between px-4 md:px-10 py-3 md:py-5 pointer-events-none" dir={rtl ? "rtl" : "ltr"}>
        <Link to="/" className={`pointer-events-auto rounded-full transition-all duration-500 px-4 py-2 ${scrolled && !open ? "bg-paper/90 backdrop-blur shadow-lg text-brand" : "text-white"} ${open ? "text-white" : ""}`}>
          <Logo kind={lang === "ar" ? "lockAR" : "lockEN"} className="h-9 md:h-11 w-auto" />
        </Link>
        <div className="pointer-events-auto flex items-center gap-3">
          <LangToggle light={scrolled && !open} />
          <button onClick={() => setOpen(!open)} aria-label={t("Menu", "القائمة")} className={`relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center transition-colors duration-500 ${open ? "bg-sun" : scrolled ? "bg-white/90 shadow-lg" : "bg-white/10 backdrop-blur border border-white/40"}`}>
            <span className="block w-6 relative h-4">
              <motion.span animate={open ? { rotate: 45, y: 7, backgroundColor: "#083050" } : { rotate: 0, y: 0, backgroundColor: scrolled ? "#083050" : "#ffffff" }} className="absolute top-0 inset-x-0 h-[2px] rounded" />
              <motion.span animate={open ? { opacity: 0 } : { opacity: 1, backgroundColor: scrolled ? "#083050" : "#ffffff" }} className="absolute top-[7px] inset-x-0 h-[2px] rounded" />
              <motion.span animate={open ? { rotate: -45, y: -7, backgroundColor: "#083050" } : { rotate: 0, y: 0, backgroundColor: scrolled ? "#083050" : "#ffffff" }} className="absolute top-[14px] inset-x-0 h-[2px] rounded" />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            className="fixed inset-0 z-[55] sea text-white overflow-y-auto"
            initial={{ clipPath: `circle(0px at ${rtl ? "52px" : "calc(100% - 52px)"} 52px)` }}
            animate={{ clipPath: `circle(160% at ${rtl ? "52px" : "calc(100% - 52px)"} 52px)` }}
            exit={{ clipPath: `circle(0px at ${rtl ? "52px" : "calc(100% - 52px)"} 52px)` }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            dir={rtl ? "rtl" : "ltr"}
          >
            <Bubbles n={10} seed={9} />
            <Kelp className="absolute bottom-0 start-0 h-[45vh] opacity-60 pointer-events-none" strands={4} />
            <div className="relative min-h-full max-w-[1500px] mx-auto px-6 md:px-14 pt-28 pb-12 grid lg:grid-cols-[1.4fr_1fr] gap-10 items-center">
              <nav>
                {NAV.map((n, i) => (
                  <div key={n.to} className="overflow-hidden">
                    <motion.div initial={{ y: "110%" }} animate={{ y: 0 }} exit={{ y: "110%" }} transition={{ duration: 0.8, delay: 0.25 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}>
                      <NavLink to={n.to} className={({ isActive }) => `group flex items-baseline gap-4 py-1 ${isActive ? "text-sun" : "text-white"}`}>
                        <span className="text-sm opacity-50 tabular-nums w-7" style={{ fontFamily: "AKHelv" }}>0{i + 1}</span>
                        <span className="display transition-all duration-500 group-hover:translate-x-3 group-hover:text-sun rtl:group-hover:-translate-x-3" style={{ ["--fs" as string]: "clamp(2.6rem, 7vw, 6rem)" }}>{t(n.en, n.ar)}</span>
                      </NavLink>
                    </motion.div>
                  </div>
                ))}
              </nav>
              <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="space-y-8">
                <Logo kind="lockEN" className="h-24 w-auto text-white" />
                <p className="lead text-white/80 max-w-md">{t("Seafood processor, importer & exporter. From the Arabian Gulf to the world — fresh, frozen, processed & customised.", "مصنع لمعالجة المأكولات البحرية واستيرادها وتصديرها. من الخليج العربي إلى العالم — طازج، مجمد، مُعالج ومُخصّص.")}</p>
                <div className="text-white/70 space-y-1 text-sm">
                  <div className="eyebrow text-sun mb-2">{t("Factory & HQ", "المصنع والمقر الرئيسي")}</div>
                  <div>{t("Qatif — Eastern Province, Kingdom of Saudi Arabia", "القطيف — المنطقة الشرقية، المملكة العربية السعودية")}</div>
                  <div dir="ltr" className={rtl ? "text-right" : ""}>www.alkhazar.com</div>
                </div>
                <div className="font-display text-sun text-3xl" style={{ fontFamily: rtl ? "AKSomar" : "AKBebas" }}>{t("The way we ‘sea’ food", "طريقتنا في البحر والغذاء")}</div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const { t, rtl } = useLang();
  return (
    <footer className="sea text-white relative pt-40 md:pt-56 pb-8 overflow-hidden">
      <TornEdge pos="top" color="#f2f1f0" edge="#9db1e8" seed={77} />
      <Bubbles n={12} seed={21} />
      <Kelp className="absolute bottom-0 start-0 h-[50%] max-h-[420px] opacity-70 pointer-events-none" strands={4} />
      <Kelp className="absolute bottom-0 end-0 h-[40%] max-h-[340px] opacity-70 pointer-events-none" strands={3} flip color="#3b63c4" color2="#7c9ae6" />
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="dark" lines={[{ t: t("Let’s talk", "لنتحدث"), tone: 0 }, { t: t("seafood", "عن المأكولات البحرية"), tone: 1, ind: 8 }]} fs="clamp(3.5rem, 11vw, 10rem)" />
        <div className="mt-14 grid md:grid-cols-4 gap-10 text-[15px]">
          <div className="space-y-4 md:col-span-1">
            <Logo kind={rtl ? "lockAR" : "lockEN"} className="h-20 w-auto text-white" />
            <p className="text-white/70 leading-relaxed">{t("Alkhazar Fisheries Factory Co. — Bahr Al Khazar, part of Kofair Holding Co.", "شركة مصنع بحر الخزر للأسماك — جزء من شركة كفير القابضة.")}</p>
          </div>
          <div>
            <div className="eyebrow text-sun mb-4">{t("Explore", "استكشف")}</div>
            <ul className="space-y-2">
              {NAV.map((n) => (
                <li key={n.to}><Link className="text-white/80 hover:text-sun transition-colors" to={n.to}>{t(n.en, n.ar)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow text-sun mb-4">{t("Our range", "منتجاتنا")}</div>
            <ul className="space-y-2">
              {cats.map((c) => (
                <li key={c.key}><Link className="text-white/80 hover:text-sun transition-colors" to={`/products?c=${encodeURIComponent(c.key)}`}>{t(c.en, c.ar)}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow text-sun mb-4">{t("Find us", "تجدوننا")}</div>
            <ul className="space-y-3 text-white/80">
              <li>{t("Factory & Headquarters — Qatif, Eastern Province", "المصنع والمقر الرئيسي — القطيف، المنطقة الشرقية")}</li>
              <li>{t("Cold storage units — Riyadh · Jeddah", "وحدات تخزين وتبريد — الرياض · جدة")}</li>
              <li>{t("Right by the Arabian Gulf, next to Qatif fish market", "على ساحل الخليج العربي، بجوار سوق السمك في القطيف")}</li>
              <li dir="ltr" className={rtl ? "text-right" : ""}>www.alkhazar.com</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap gap-3 justify-between text-xs text-white/55">
          <span>© {new Date().getFullYear()} {t("Alkhazar Fisheries Factory Co. All rights reserved.", "الخزر — شركة مصنع بحر الخزر للأسماك. جميع الحقوق محفوظة.")}</span>
          <span>{t("Energetic. Confident. Clean.", "حيوية. ثقة. نقاء.")}</span>
        </div>
      </div>
    </footer>
  );
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v += 2 + Math.random() * 4;
      if (v >= 100) { v = 100; clearInterval(id); setTimeout(() => setOut(true), 250); setTimeout(onDone, 1250); }
      setN(Math.round(v));
    }, 40);
    return () => clearInterval(id);
  }, [onDone]);
  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand text-white" initial={{ y: 0 }} animate={out ? { y: "-105%" } : { y: 0 }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
      <div className="absolute inset-x-0 -bottom-[1px] translate-y-full"><div className="relative h-24"><TornEdge pos="top" color="#21409a" edge="#9db1e8" seed={5} /></div></div>
      <div className="relative w-40 h-40 md:w-52 md:h-52">
        <Logo kind="emblem" className="absolute inset-0 w-full h-full" color="rgba(255,255,255,.22)" />
        <div className="absolute inset-0" style={{ clipPath: `inset(${100 - n}% 0 0 0)` }}>
          <Logo kind="emblem" className="w-full h-full" color="#ffd400" />
        </div>
      </div>
      <div className="mt-8 display tabular-nums" style={{ ["--fs" as string]: "3rem" }}>{n}%</div>
      <div className="eyebrow mt-2 text-white/70" dir="ltr">ALKHAZAR · THE WAY WE ‘SEA’ FOOD</div>
    </motion.div>
  );
}

/** Page-change curtain with torn edge */
export function Curtain({ id }: { id: string }) {
  return (
    <motion.div key={id} className="fixed inset-0 z-[80] pointer-events-none" initial={{ y: "105%" }} animate={{ y: ["105%", "0%", "0%", "-105%"] }} transition={{ duration: 1.25, times: [0, 0.42, 0.56, 1], ease: "easeInOut" }}>
      <div className="absolute inset-0 sea flex items-center justify-center">
        <Logo kind="emblem" className="w-28 h-28" color="#ffd400" />
      </div>
      <div className="absolute inset-x-0 top-0 -translate-y-full"><div className="relative h-28"><TornEdge pos="bottom" color="#1d3c8c" edge="#9db1e8" seed={13} /></div></div>
    </motion.div>
  );
}
