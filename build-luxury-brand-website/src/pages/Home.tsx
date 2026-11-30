import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { blobPolygon } from "@/lib/shapes";
import { cats, clientImgs, products, steps, timeline, certs } from "@/lib/data";
import { Blob, TornEdge, TornNote } from "@/components/Torn";
import { Bubbles, Emblem, Kelp, Shoal, WaveLines } from "@/components/Decor";
import { Counter, Marquee, Parallax, Reveal, Title } from "@/components/Motion";
import { BtnTorn, CTA, Icon } from "@/components/Shared";

/* ───────────── HERO ───────────── */
function Hero() {
  const { t } = useLang();
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 }), sy = useSpring(my, { stiffness: 50, damping: 18 });
  const x1 = useTransform(sx, (v) => v * -30), y1 = useTransform(sy, (v) => v * -20);
  const x2 = useTransform(sx, (v) => v * 40), y2 = useTransform(sy, (v) => v * 26);
  const x3 = useTransform(sx, (v) => v * -12), y3 = useTransform(sy, (v) => v * -8);
  const onMove = (e: React.MouseEvent) => { mx.set(e.clientX / window.innerWidth - 0.5); my.set(e.clientY / window.innerHeight - 0.5); };
  const scrollDown = () => document.getElementById("story")?.scrollIntoView({ behavior: "smooth" });
  return (
    <section onMouseMove={onMove} className="sea relative min-h-[100svh] overflow-hidden text-white pt-32 md:pt-40 pb-56 md:pb-64">
      <Bubbles n={18} seed={7} />
      <Shoal n={5} seed={3} />
      <motion.div style={{ x: x3, y: y3 }} className="absolute -top-24 end-[-8%] w-[52vw] max-w-[760px] pointer-events-none">
        <Emblem className="w-full anim-spin opacity-[.06]" color="#ffffff" />
      </motion.div>
      <motion.div style={{ x: x1, y: y1 }} className="absolute bottom-0 start-[-2%] h-[46%] max-h-[420px] pointer-events-none"><Kelp className="h-full opacity-70" strands={4} /></motion.div>
      <motion.div style={{ x: x1, y: y1 }} className="absolute bottom-0 end-[1%] h-[38%] max-h-[340px] pointer-events-none"><Kelp className="h-full opacity-70" flip strands={3} color="#3b63c4" color2="#7c9ae6" /></motion.div>

      <div className="relative max-w-[1500px] mx-auto px-5 md:px-14 z-[5]">
        <Reveal v="fade" delay={1.6}><div className="eyebrow text-sun mb-5 md:mb-8">{t("Alkhazar Fisheries Factory Co.", "الخزر — مصنع بحر الخزر للأسماك")}</div></Reveal>
        <Title
          theme="dark"
          delay={1.7}
          fs="clamp(3.9rem, 12.5vw, 13.5rem)"
          lines={[
            { t: t("The way", "نصطاد الجودة"), tone: 1 },
            { t: t("we ‘sea’", "من أعماق الخليج"), tone: 0, ind: 10, icon: <span className="inline-block w-[.8em] h-[.8em] shrink-0"><Blob round src={img.worker} seed={3} className="w-full h-full" pos="60% 30%" /></span> },
            { t: t("food", "إلى مائدتك"), tone: 1, ind: 22 },
          ]}
        />
        <Reveal delay={2.4} className="ltr:md:ms-[27vw]"><p className="lead max-w-md mt-8 text-white/85">{t("Seafood processor, importer & exporter — from the Arabian Gulf to your table, since 1947.", "مصنع لمعالجة المأكولات البحرية واستيرادها وتصديرها — من الخليج العربي إلى مائدتك منذ عام 1947.")}</p></Reveal>
      </div>

      <motion.div style={{ x: x2, y: y2 }} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.2, duration: 1.1, type: "spring" }} className="absolute top-32 end-8 w-[290px] hidden lg:block z-[6]">
        <TornNote seed={14} rotate={3} bg="#e7e5e4">
          <p className="text-[15px] leading-relaxed italic">{t("Seventy-five years of experience in the seafood industry — from a fish market in Qatif to tables across the Kingdom and beyond.", "خمسة وسبعون عاماً من الخبرة في قطاع المأكولات البحرية — من سوق سمك في القطيف إلى موائد المملكة وما وراءها.")}</p>
        </TornNote>
      </motion.div>

      <motion.div style={{ x: x2, y: y2 }} initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1 }} transition={{ delay: 2.0, duration: 1.2 }} className="absolute bottom-24 md:bottom-28 start-[3%] rtl:start-auto rtl:end-[3%] w-[44vw] md:w-[27vw] max-w-[420px] z-[4]">
        <Blob src={img.factory} seed={11} float className="aspect-[1/1.1] w-full" pos="50% 40%" />
      </motion.div>

      <motion.div style={{ x: x1, y: y1 }} className="absolute bottom-28 md:bottom-36 end-[5%] md:end-[10%] rtl:end-auto rtl:start-[5%] md:rtl:start-[10%] z-[6]">
        <motion.div initial={{ opacity: 0, rotate: -20, scale: 0.5 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} transition={{ delay: 2.5, type: "spring", stiffness: 80 }}>
          <BtnTorn onClick={scrollDown} seed={21}>{t("Dive in", "اغطس معنا")}</BtnTorn>
        </motion.div>
      </motion.div>
      <TornEdge pos="bottom" color="#f2f1f0" seed={31} />
    </section>
  );
}

/* ───────────── STORY ───────────── */
function Story() {
  const { t } = useLang();
  const cols = [
    { im: img.hassan, y: "mt-0", en: "1947 — Where it began", ar: "1947 — حيث بدأت الحكاية", pEn: "Hassan M. Kofair funded the seafood business with an incredible entrepreneurial spirit — bringing fish, shrimp and local seafood from the Gulf to the market in Qatif.", pAr: "أسّس حسن م. كفير تجارة المأكولات البحرية بروح ريادية استثنائية، فكان يجلب الأسماك والروبيان والمأكولات المحلية من مياه الخليج إلى سوق القطيف.", seed: 5 },
    { im: img.factory, y: "md:mt-28", en: "2008 — The factory", ar: "2008 — المصنع", pEn: "A quality-focused processing facility, distributor, importer and exporter, located near one of the largest fish markets in the Middle East.", pAr: "منشأة لمعالجة المأكولات البحرية تركّز على الجودة، وموزّع ومستورد ومصدّر، بالقرب من أحد أكبر أسواق السمك في الشرق الأوسط.", seed: 9 },
    { im: img.shrimp, y: "md:mt-56", en: "Today — 110+ products", ar: "اليوم — +110 منتج", pEn: "Together with skilled fishermen, production facilities and niche suppliers, we made the path from catch to market as short and efficient as possible.", pAr: "بالتعاون مع صيادين مهرة ومرافق إنتاج وموردين متخصصين، جعلنا الطريق من الصيد إلى السوق قصيراً وفعّالاً قدر الإمكان.", seed: 14 },
  ];
  return (
    <section id="story" className="relative bg-paper grain pt-16 pb-72 overflow-hidden">
      <div className="absolute -top-20 -start-40 w-[600px] h-[600px] rounded-full bg-[#c9d6f2]/50 blur-3xl" />
      <div className="absolute top-[40%] -end-40 w-[600px] h-[600px] rounded-full bg-[#dfe7f7]/70 blur-3xl" />
      <Kelp className="absolute bottom-0 -start-6 h-[300px] opacity-80 hidden md:block" strands={3} color="#9db1e8" color2="#b9c8f0" />
      <Kelp className="absolute bottom-10 end-[-20px] h-[360px] opacity-80 hidden md:block" strands={4} flip color="#8aa2e6" color2="#b9c8f0" />
      <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="light" fs="clamp(3.2rem, 9.5vw, 9.5rem)" lines={[{ t: t("Where the sea", "حيث يلتقي البحر"), tone: 0 }, { t: t("meets tradition", "بالأصالة"), tone: 1, ind: 12 }]} />
        <div className="grid md:grid-cols-3 gap-14 md:gap-10 mt-20">
          {cols.map((c, i) => (
            <div key={i} className={c.y}>
              <Reveal v="tilt" delay={i * 0.12}>
                <Parallax from={30 + i * 20} to={-30 - i * 15}>
                  <Blob src={c.im} seed={c.seed} className="aspect-[1/1.12] w-[82%] mx-auto" pos="50% 35%" />
                </Parallax>
              </Reveal>
              <Reveal delay={0.2} className="mt-8 max-w-[340px] mx-auto">
                <h3 className="font-bold text-lg mb-2 text-navy">{t(c.en, c.ar)}</h3>
                <p className="text-navy/75 leading-relaxed text-[15px]">{t(c.pEn, c.pAr)}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <Reveal className="mt-24 flex justify-center"><TornNote bg="#ffd400" seed={19} rotate={-2} className="max-w-xl"><p className="text-xl md:text-2xl text-center display" style={{ ["--fs" as string]: "2.4rem", textTransform: "none" }}>{t("The way we ‘sea’ food", "هكذا نرى البحر… وهكذا نصنع الغذاء")}</p></TornNote></Reveal>
      </div>
      <TornEdge pos="bottom" color="#24459f" edge="#9db1e8" seed={41} />
    </section>
  );
}

/* ───────────── DIVE (sticky scroll story) ───────────── */
function Dive() {
  const { t, rtl } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) => setIdx(Math.min(steps.length - 1, Math.floor(v * steps.length))));
  const fishY = useTransform(p, [0, 1], ["0%", "88%"]);
  const dark = useTransform(p, [0, 1], [0, 0.55]);
  const s = steps[idx];
  return (
    <section className="sea relative -mt-px">
      <div className="relative pt-40 pb-24 overflow-hidden">
        <Bubbles n={10} seed={31} />
        <Shoal n={3} seed={9} reverse />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <Title theme="dark" fs="clamp(3.6rem, 11vw, 11rem)" lines={[{ t: t("Let’s dive", "هيا نغوص"), tone: 1 }, { t: t("from catch", "من الصيد"), tone: 0, ind: 10 }, { t: t("to table", "إلى المائدة"), tone: 1, ind: 22 }]} />
          <Reveal delay={0.3}><p className="lead max-w-md mt-8 text-white/80">{t("Eight careful steps, one standard. Scroll to follow a catch through our factory.", "ثماني خطوات دقيقة بمعيار واحد. تابع التمرير لتتبّع رحلة الصيد داخل مصنعنا.")}</p></Reveal>
        </div>
      </div>

      <div ref={ref} style={{ height: `${steps.length * 95}vh` }} className="relative">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <motion.div className="absolute inset-0 bg-[#031a33]" style={{ opacity: dark }} />
          <Bubbles n={16} seed={55} />
          <div className="relative h-full max-w-[1500px] mx-auto px-6 md:px-14 grid lg:grid-cols-[auto_1fr_1.05fr] gap-4 lg:gap-12 items-center pt-24 pb-10">
            {/* gauge */}
            <div className="hidden lg:block relative h-[62vh] w-12">
              <div className="absolute inset-y-0 start-1/2 w-px bg-white/25" />
              {steps.map((_, i) => (
                <div key={i} className={`absolute start-1/2 -translate-x-1/2 w-3 h-3 rounded-full border transition-colors duration-500 ${i <= idx ? "bg-sun border-sun" : "border-white/40 bg-transparent"}`} style={{ top: `${(i / (steps.length - 1)) * 100}%` }} />
              ))}
              <motion.div className="absolute start-1/2 -translate-x-1/2 w-9" style={{ top: fishY }}>
                <Emblem className="w-9 h-9" color="#ffd400" />
              </motion.div>
            </div>
            {/* text */}
            <div className="order-2 lg:order-none">
              <AnimatePresence mode="wait">
                <motion.div key={idx} initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                  <div className="display text-sun" style={{ ["--fs" as string]: "clamp(5rem, 14vw, 12rem)", WebkitTextStroke: "0px" }}>{s.n}</div>
                  <h3 className="display text-white mt-1" style={{ ["--fs" as string]: "clamp(2.6rem, 6vw, 5.5rem)" }}>{t(s.en, s.ar)}</h3>
                  <p className="lead text-white/85 mt-4 max-w-lg">{t(s.pEn, s.pAr)}</p>
                </motion.div>
              </AnimatePresence>
              <div className="flex gap-2 mt-8">{steps.map((_, i) => <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === idx ? "w-12 bg-sun" : "w-4 bg-white/30"}`} />)}</div>
            </div>
            {/* illustration */}
            <div className="relative order-1 lg:order-none w-full max-w-[520px] justify-self-center aspect-[1/1] max-h-[44vh] lg:max-h-none">
              <AnimatePresence mode="popLayout">
                <motion.div key={idx} className="absolute inset-0" initial={{ opacity: 0, scale: 0.7, rotate: rtl ? 8 : -8, y: 80 }} animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }} exit={{ opacity: 0, scale: 0.8, y: -80 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                  <Blob src={img[s.img]} seed={idx * 3 + 2} float className="w-full h-full" />
                </motion.div>
              </AnimatePresence>
              <Emblem className="absolute -top-6 -end-4 w-16 md:w-24 anim-bob opacity-90" color="#ffd400" />
            </div>
          </div>
        </div>
      </div>
      <TornEdge pos="bottom" color="#f2f1f0" seed={52} />
      <div className="h-16" />
    </section>
  );
}

/* ───────────── NUMBERS ───────────── */
function Numbers() {
  const { t } = useLang();
  const stats = [
    { n: 75, s: "+", en: "Years of experience in the seafood industry", ar: "سنة من الخبرة في قطاع المأكولات البحرية" },
    { n: 110, s: "+", en: "Seafood products", ar: "منتج بحري" },
    { n: 4, s: "", en: "Production lines", ar: "خطوط إنتاج" },
    { n: 9000000, s: "+", en: "Kg of yearly production", ar: "كجم إنتاج سنوي" },
  ];
  const cap = [
    { n: 2000, en: "Peeling", ar: "التقشير", ic: "fish" },
    { n: 3000, en: "Filleting", ar: "التقطيع", ic: "knife" },
    { n: 45000, en: "Freezing", ar: "التجميد", ic: "snow" },
  ];
  return (
    <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
      <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="light" fs="clamp(3rem, 8.5vw, 8.5rem)" lines={[{ t: t("Glances of", "لمحات من"), tone: 0 }, { t: t("our production", "إنتاجنا"), tone: 1, ind: 10 }]} />
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-12 mt-16 items-center">
          <Reveal v="tilt">
            <TornNote bg="#21409a" color="#fff" seed={23} rotate={-1.2} className="">
              <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10 py-8 px-2 md:px-8">
                {stats.map((s, i) => (
                  <div key={i} className="flex items-end gap-4 border-b border-white/20 pb-6">
                    <div className="display text-sun shrink-0" style={{ ["--fs" as string]: "clamp(3.2rem, 6vw, 5.6rem)" }}><Counter to={s.n} suffix={s.s} /></div>
                    <div className="text-white/85 text-sm leading-snug pb-2">{t(s.en, s.ar)}</div>
                  </div>
                ))}
              </div>
            </TornNote>
          </Reveal>
          <Reveal v="zoom" className="justify-self-center w-full max-w-[420px]">
            <Parallax from={40} to={-40}><Blob src={img.peeling} seed={6} float className="aspect-square w-full" /></Parallax>
          </Reveal>
        </div>
        <div className="mt-24">
          <Reveal v="fade"><div className="eyebrow text-brand mb-8">{t("Production capability — kg / day", "القدرة الإنتاجية — كجم / يوم")}</div></Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {cap.map((c, i) => (
              <Reveal key={i} delay={i * 0.12} v="up">
                <div className="relative bg-sand p-8 pt-10 overflow-hidden group hover:-translate-y-2 transition-transform duration-500">
                  <WaveLines className="absolute bottom-0 inset-x-0 w-full h-10 opacity-40 group-hover:opacity-80 transition-opacity" color="#21409a" width={3} />
                  <Icon name={c.ic} className="w-14 h-14 mb-4" />
                  <div className="display text-navy" style={{ ["--fs" as string]: "clamp(2.2rem, 3.5vw, 3.2rem)" }}>{t(c.en, c.ar)}</div>
                  <div className="display text-brand mt-1" style={{ ["--fs" as string]: "clamp(3.4rem, 6vw, 5.6rem)" }}><Counter to={c.n} /></div>
                  <div className="text-navy/60 text-sm mt-1 pb-6">{t("Kg / day", "كجم / يوم")}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────── HORIZONTAL CATEGORIES ───────────── */
function Categories() {
  const { t, rtl } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(1200);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useEffect(() => {
    const calc = () => trackRef.current && setDist(Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80));
    calc();
    window.addEventListener("resize", calc);
    const id = setTimeout(calc, 800);
    return () => { window.removeEventListener("resize", calc); clearTimeout(id); };
  }, []);
  const x = useTransform(p, [0, 1], [0, -dist]);
  const counts = useMemo(() => Object.fromEntries(cats.map((c) => [c.key, products.filter((x) => x.cat === c.key).length])), []);
  return (
    <section ref={ref} className="relative bg-paper grain" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 h-[100svh] overflow-hidden flex items-center">
        <div className="absolute top-1/2 -translate-y-1/2 start-0 w-[500px] h-[500px] rounded-full bg-[#c9d6f2]/50 blur-3xl" />
        <motion.div ref={trackRef} style={{ x }} dir="ltr" className="flex items-center gap-8 md:gap-12 ps-6 md:ps-14 pe-24 w-max relative z-[2]">
          <div className="w-[88vw] md:w-[58vw] shrink-0" dir={rtl ? "rtl" : "ltr"}>
            <Title theme="light" fs="clamp(3rem, 8vw, 8.5rem)" lines={[{ t: t("Fish, shrimp", "سمك وروبيان"), tone: 0 }, { t: t("or whatever", "أو أياً كان"), tone: 1, ind: 8 }, { t: t("you crave?", "ما تشتهيه؟"), tone: 1, ind: 16 }]} />
            <p className="lead max-w-md mt-8 text-navy/75">{t("Over 110 products — wild Gulf catch, farmed fish, crustaceans, shellfish, an international frozen range and ready-to-cook lines. Keep scrolling.", "أكثر من 110 منتجات — صيد الخليج البري، أسماك المزارع، القشريات، الرخويات، مجمدات عالمية ومنتجات جاهزة للطبخ. تابع التمرير.")}</p>
          </div>
          {cats.map((c, i) => (
            <CatCard key={c.key} c={c} i={i} count={counts[c.key]} rtl={rtl} t={t} />
          ))}
          <div className="w-[60vw] md:w-[26vw] shrink-0" dir={rtl ? "rtl" : "ltr"}>
            <BtnTorn to="/products">{t("Full catalogue", "الكتالوج الكامل")}</BtnTorn>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
function CatCard({ c, i, count, rtl, t }: { c: (typeof cats)[number]; i: number; count: number; rtl: boolean; t: (a: string, b: string) => string }) {
  const clip = useMemo(() => blobPolygon(i * 7 + 3, 64, 0.025), [i]);
  return (
    <Link to={`/products?c=${encodeURIComponent(c.key)}`} className={`group shrink-0 relative w-[300px] md:w-[360px] ${i % 2 ? "mt-24 md:mt-32" : "-mt-20 md:-mt-24"}`} dir={rtl ? "rtl" : "ltr"}>
      <div className="relative aspect-[1/1.3]" style={{ filter: "drop-shadow(0 12px 20px rgba(8,48,80,.2))" }}>
        <div className="absolute inset-0 bg-[#e2e0df] grain transition-colors duration-500 group-hover:bg-[#d3ddf3]" style={{ clipPath: clip }} />
        <div className="relative z-[2] px-14 pt-[4.5rem]">
          <div className="text-brand text-xs tracking-widest mb-2">0{i + 1} · {count} {t("products", "منتج")}</div>
          <div className="font-bold text-[19px] text-navy leading-tight">{t(c.en, c.ar)}</div>
          <p className="text-[12.5px] text-navy/65 mt-2 leading-snug line-clamp-3">{t(c.blurbEn, c.blurbAr)}</p>
        </div>
        <div className="absolute inset-x-0 bottom-8 z-[2] flex justify-center">
          <div className="w-[56%] aspect-square transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6">
            <Blob round src={img[c.img]} seed={i} className="w-full h-full" />
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ───────────── LEGACY (yellow) ───────────── */
function Legacy() {
  const { t } = useLang();
  const people = [
    { im: img.hassan, n: "Hassan M. Kofair", nAr: "حسن م. كفير", r: "Founder · 1947", rAr: "المؤسس · 1947", seed: 4 },
    { im: img.chairman, n: "Ibrahim H. Kofair", nAr: "إبراهيم ح. كفير", r: "Board Chairman", rAr: "رئيس مجلس الإدارة", seed: 8 },
    { im: img.ceo, n: "Hussain H. Kofair", nAr: "حسين ح. كفير", r: "CEO", rAr: "الرئيس التنفيذي", seed: 12 },
  ];
  return (
    <section className="sun-bg grain relative pt-44 pb-40 overflow-hidden">
      <TornEdge pos="top" color="#f2f1f0" edge="#ffe766" seed={61} />
      <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="light" fs="clamp(3rem, 9vw, 9rem)" lines={[{ t: t("The Kofair", "إرث عائلة"), tone: 1 }, { t: t("family legacy", "كفير العريق"), tone: 0, ind: 9 }]} />
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-10 mt-12 items-start">
          <Reveal><p className="lead text-navy/90 max-w-md">{t("For over 75 years the family has owned the company, which remains entirely Saudi-capitalised — now under the supervision of Hussain and his brothers, driving growth in line with Vision 2030.", "على مدى أكثر من 75 عاماً ما زالت العائلة تملك الشركة التي تبقى سعودية رأس المال بالكامل، بإشراف حسين وإخوته، لتحقيق النمو بما يتماشى مع رؤية 2030.")}</p></Reveal>
          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {people.map((p, i) => (
              <Reveal key={i} v="tilt" delay={i * 0.15} className={i === 1 ? "mt-10" : i === 2 ? "mt-20" : ""}>
                <Parallax from={20 + i * 20} to={-20 - i * 10}>
                  <div className="relative">
                    <Blob src={p.im} seed={p.seed} className="aspect-[1/1.15] w-full" pos="50% 25%" />
                    <TornNote bg="#f2f1f0" seed={p.seed + 2} rotate={i % 2 ? 2 : -3} className="relative -mt-8 mx-auto w-[92%]"><div className="text-center -my-3 -mx-3"><div className="font-bold text-[13px] md:text-[15px]">{t(p.n, p.nAr)}</div><div className="text-[11px] md:text-xs text-brand">{t(p.r, p.rAr)}</div></div></TornNote>
                  </div>
                </Parallax>
              </Reveal>
            ))}
          </div>
        </div>

        {/* timeline */}
        <div className="mt-28">
          <div className="relative">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: "easeInOut" }} className="hidden lg:block absolute top-[34px] inset-x-0 h-[3px] bg-brand origin-left rtl:origin-right" />
            <div className="grid lg:grid-cols-7 gap-8 lg:gap-4">
              {timeline.map((m, i) => (
                <Reveal key={m.y} delay={i * 0.12}>
                  <div className="relative">
                    <div className="hidden lg:block w-4 h-4 rounded-full bg-navy ring-4 ring-sun mb-3" style={{ marginTop: 27 }} />
                    <div className="display text-brand" style={{ ["--fs" as string]: "clamp(2.6rem, 4vw, 4rem)" }}>{m.y}</div>
                    <p className="text-[13px] leading-snug text-navy/85 mt-2 max-w-[200px]">{t(m.en, m.ar)}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <Reveal className="mt-16"><BtnTorn to="/about" bg="#21409a" color="#fff" seed={30}>{t("Our story", "قصتنا")}</BtnTorn></Reveal>
      </div>
      <TornEdge pos="bottom" color="#f2f1f0" edge="#ffe766" seed={63} />
    </section>
  );
}

/* ───────────── MAP ───────────── */
function MapSection() {
  const { t } = useLang();
  const [tab, setTab] = useState<"kingdom" | "gulf">("gulf");
  const markets = [["Dammam Fish Market", "سوق السمك بالدمام"], ["Qatif Old Fish Market", "سوق السمك القديم بالقطيف"], ["Tarut Fish Market", "سوق السمك بتاروت"], ["Jubail Fish Market", "سوق السمك بالجبيل"]];
  return (
    <section className="relative bg-paper grain py-20 md:py-28 overflow-hidden">
      <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="light" fs="clamp(3rem, 8.5vw, 8.5rem)" lines={[{ t: t("Right by", "على شاطئ"), tone: 1 }, { t: t("the sea", "البحر مباشرة"), tone: 0, ind: 10 }]} />
        <div className="grid lg:grid-cols-[1fr_1.35fr] gap-12 mt-14 items-center">
          <div>
            <Reveal><p className="lead text-navy/80">{t("The factory sits in a strategic place near the local fish market in Qatif, on the Arabian Gulf coast of the Eastern Province. The site was chosen to ease raw-material movement from the market — minimal damage, no quality deterioration in transit.", "يقع المصنع في موقع استراتيجي بالقرب من سوق السمك المحلي في القطيف على ساحل الخليج العربي بالمنطقة الشرقية، وقد اختير الموقع لتسهيل نقل المواد الخام من السوق دون أضرار أو تدهور في الجودة أثناء النقل.")}</p></Reveal>
            <Reveal delay={0.15}><p className="lead text-navy/80 mt-4">{t("With cold storage units in Riyadh and Jeddah, and access to air, sea and land transport, goods move with the optimum speed.", "ومع وحدات التخزين والتبريد في الرياض وجدة، وسهولة الوصول إلى النقل الجوي والبحري والبري، تتحرك البضائع بأفضل سرعة.")}</p></Reveal>
            <Reveal delay={0.25} className="flex flex-wrap gap-2 mt-6">
              {markets.map((m) => <span key={m[0]} className="px-4 py-2 bg-sand text-sm text-navy rounded-full">{t(m[0], m[1])}</span>)}
            </Reveal>
            <Reveal delay={0.3} className="mt-8 flex gap-3">
              {(["gulf", "kingdom"] as const).map((k) => (
                <button key={k} onClick={() => setTab(k)} className={`px-6 h-12 rounded-full text-sm tracking-wide transition-all ${tab === k ? "bg-brand text-white scale-105" : "bg-sand text-navy hover:bg-[#d9d6d4]"}`}>{k === "gulf" ? t("Around the factory", "حول المصنع") : t("Across the Kingdom", "في أنحاء المملكة")}</button>
              ))}
            </Reveal>
          </div>
          <Reveal v="tilt">
            <TornNote bg={tab === "gulf" ? "#ffd400" : "#ffffff"} seed={tab === "gulf" ? 33 : 35} rotate={1.2} className="max-w-[780px] mx-auto">
              <AnimatePresence mode="wait">
                <motion.img key={tab} src={tab === "gulf" ? img.map_gulf : img.map_kingdom} alt="Map" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.5 }} className="w-full -m-3 mix-blend-multiply" />
              </AnimatePresence>
            </TornNote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────── TRUST ───────────── */
function Trust() {
  const { t } = useLang();
  const a = clientImgs.slice(0, 8), b = clientImgs.slice(8);
  return (
    <section className="sea relative text-white pt-48 pb-52 overflow-hidden">
      <TornEdge pos="top" color="#f2f1f0" edge="#9db1e8" seed={71} />
      <Bubbles n={10} seed={61} />
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
        <Title theme="dark" fs="clamp(3rem, 8.5vw, 8.5rem)" lines={[{ t: t("Trusted by", "يثق بنا"), tone: 0 }, { t: t("the Kingdom’s best", "الأفضل في المملكة"), tone: 1, ind: 8 }]} />
      </div>
      <div className="relative mt-16 space-y-6">
        <Marquee>{[...a, ...b].map((c) => <img key={c} src={img[c]} alt="" className="w-28 h-28 md:w-36 md:h-36 rounded-full shrink-0 bg-white" />)}</Marquee>
        <Marquee reverse>{[...b, ...a].map((c) => <img key={c} src={img[c]} alt="" className="w-28 h-28 md:w-36 md:h-36 rounded-full shrink-0 bg-white" />)}</Marquee>
      </div>
      <div className="relative max-w-[1500px] mx-auto px-6 md:px-14 mt-20">
        <div className="eyebrow text-sun mb-6">{t("Certified to the highest standards", "معتمدون وفق أعلى المعايير")}</div>
        <div className="flex flex-wrap gap-4">
          {certs.map((c, i) => (
            <Reveal key={c.n} v="zoom" delay={i * 0.08}>
              <TornNote seed={40 + i} rotate={(i % 3) - 1} bg={i % 2 ? "#ffd400" : "#f2f1f0"}><div className="display text-brand -my-2" style={{ ["--fs" as string]: "1.9rem" }}>{c.n}</div></TornNote>
            </Reveal>
          ))}
        </div>
        <div className="mt-10"><BtnTorn to="/quality">{t("Quality & certificates", "الجودة والشهادات")}</BtnTorn></div>
      </div>
      <TornEdge pos="bottom" color="#f2f1f0" seed={81} />
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Dive />
      <Numbers />
      <Categories />
      <Legacy />
      <MapSection />
      <Trust />
      <CTA />
    </>
  );
}
