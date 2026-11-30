import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { clientImgs } from "@/lib/data";
import { Blob, TornEdge } from "@/components/Torn";
import { Bubbles } from "@/components/Decor";
import { Parallax, Reveal } from "@/components/Motion";
import { CTA, PageHero, SectionHead } from "@/components/Shared";

export default function Media() {
  const { t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const awards = [["award2", t("Recognition on stage", "تكريم على المنصة")], ["award3", t("Honoured for excellence", "تكريم للتميز")], ["award1", t("Industry exhibition", "معرض القطاع")]];
  const events = ["ev2", "ev5", "ev3", "ev4", "ev1"];
  return (
    <>
      <PageHero
        eyebrow={t("Partners & moments", "شركاء ولحظات")}
        lines={[{ t: t("Clients", "عملاؤنا"), tone: 1 }, { t: t("& events", "وفعالياتنا"), tone: 0, ind: 12 }]}
        sub={t("From national giants to neighbourhood markets — the names who trust Alkhazar, and the moments we have shared along the way.", "من الشركات الوطنية الكبرى إلى أسواق الحي — الأسماء التي تثق بالخزر، واللحظات التي عشناها معاً.")}
        img={img.award2}
        seed={31}
        imgSeed={18}
      />

      <section className="relative bg-paper grain py-20 md:py-28 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("Key clients", "عملاؤنا الرئيسيون")} lines={[{ t: t("Trusted by", "يثق بنا"), tone: 0 }, { t: t("the Kingdom’s best", "الأفضل في المملكة"), tone: 1, ind: 8 }]} />
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 mt-16">
            {clientImgs.map((c, i) => (
              <Reveal key={c} v="zoom" delay={(i % 8) * 0.06}>
                <motion.img src={img[c]} alt="" whileHover={{ scale: 1.12, rotate: i % 2 ? 4 : -4, y: -6 }} transition={{ type: "spring", stiffness: 260 }} className="rounded-full w-full shadow-lg bg-white" />
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#24459f" seed={191} />
      </section>

      <section className="sea relative text-white py-32 md:py-44 overflow-hidden">
        <Bubbles n={12} seed={74} />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("Awards", "الجوائز")} lines={[{ t: t("Moments", "لحظات"), tone: 0 }, { t: t("worth framing", "تستحق التأطير"), tone: 1, ind: 10 }]} />
          <div className="grid md:grid-cols-3 gap-10 mt-20">
            {awards.map((a, i) => (
              <Reveal key={a[0]} v="tilt" delay={i * 0.15} className={i === 1 ? "md:mt-16" : i === 2 ? "md:mt-32" : ""}>
                <Parallax from={30} to={-30}>
                  <button onClick={() => setOpen(a[0])} className="block w-full"><Blob src={img[a[0]]} seed={i * 6 + 2} float className="aspect-[1/1.1] w-full" /></button>
                  <div className="eyebrow text-sun mt-5 text-center">{a[1]}</div>
                </Parallax>
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={193} />
      </section>

      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("Events", "الفعاليات")} lines={[{ t: t("Meet us", "قابلنا"), tone: 0 }, { t: t("on the floor", "في المعارض"), tone: 1, ind: 10 }]} />
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 mt-16 [&>*]:mb-5">
            {events.map((e, i) => (
              <Reveal key={e} v="up" delay={(i % 3) * 0.1} className="break-inside-avoid">
                <button onClick={() => setOpen(e)} className="relative block w-full overflow-hidden group">
                  <img src={img[e]} alt="" className="w-full transition-transform duration-[1200ms] group-hover:scale-110" />
                  <span className="absolute inset-0 bg-brand/0 group-hover:bg-brand/30 transition-colors duration-500" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[90] bg-navy/90 backdrop-blur flex items-center justify-center p-6 cursor-zoom-out">
            <motion.img initial={{ scale: 0.8, rotate: -2 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.8 }} src={img[open]} alt="" className="max-h-[88vh] max-w-full shadow-2xl border-8 border-white" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
