import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { certs, pcerts } from "@/lib/data";
import { Blob, TornEdge, TornNote } from "@/components/Torn";
import { Bubbles, Emblem } from "@/components/Decor";
import { Parallax, Reveal, Title } from "@/components/Motion";
import { CTA, Icon, PageHero, SectionHead } from "@/components/Shared";

export default function Quality() {
  const { t } = useLang();
  const pillars = [
    ["shield", t("Safety", "السلامة")], ["leaf", t("Hygiene", "النظافة")], ["eye", t("Quality", "الجودة")], ["box", t("Customised products", "منتجات مخصصة")], ["target", t("Efficiency", "الكفاءة")],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("Quality & certificates", "الجودة والشهادات")}
        lines={[{ t: t("Quality", "جودة"), tone: 1 }, { t: t("you can trust", "تستحق ثقتك"), tone: 0, ind: 10 }]}
        sub={t("Choose Alkhazar’s products for guaranteed high quality, price competitiveness, food safety and diversity — backed by world-recognised certifications.", "اختر منتجات الخزر لجودة عالية مضمونة وأسعار تنافسية وسلامة غذاء وتنوع — مدعومة بشهادات معترف بها عالمياً.")}
        img={img.crab}
        seed={27}
        imgSeed={15}
      />

      <section className="relative bg-paper grain py-20 md:py-28 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Title theme="light" fs="clamp(2.8rem, 7vw, 6.5rem)" lines={[{ t: t("Quality", "فحص"), tone: 0 }, { t: t("screening", "الجودة"), tone: 1, ind: 10 }]} />
            <Reveal delay={0.2}><p className="lead text-navy/80 mt-8 max-w-xl">{t("With a team of trained and skilled buyers, we meticulously select the finest seafood, ensuring freshness and premium quality with every batch. Our dedicated QC team oversees all aspects of production, from processing to packaging, adhering to strict standards and protocols.", "مع فريق من المشترين المدرّبين والماهرين، ننتقي بدقة أجود المأكولات البحرية لضمان الطزاجة والجودة الفائقة في كل دفعة. ويشرف فريق ضبط الجودة المتخصص على جميع جوانب الإنتاج، من المعالجة إلى التغليف، وفق معايير وبروتوكولات صارمة.")}</p></Reveal>
            <Reveal delay={0.3}><p className="lead text-navy/80 mt-4 max-w-xl">{t("Random sampling procedures, including thorough lab tests, cooking evaluations and sensory tastings, are conducted to guarantee the highest quality products for our consumers.", "تُجرى إجراءات أخذ العينات العشوائية، بما فيها الفحوصات المخبرية الدقيقة وتقييم الطبخ والتذوق الحسي، لضمان أعلى جودة لمنتجاتنا.")}</p></Reveal>
          </div>
          <Reveal v="tilt"><Parallax from={30} to={-30}><Blob src={img.iso_quality} seed={37} float className="aspect-square w-[85%] max-w-[480px] mx-auto" /></Parallax></Reveal>
        </div>
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 mt-20 grid grid-cols-2 md:grid-cols-5 gap-4">
          {pillars.map((p, i) => (
            <Reveal key={i} delay={i * 0.08} v="zoom">
              <div className="bg-sand p-6 text-center hover:bg-brand hover:text-white transition-colors duration-500 group">
                <Icon name={p[0]} className="w-14 h-14 mx-auto" />
                <div className="font-bold mt-3">{p[1]}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <TornEdge pos="bottom" color="#24459f" seed={171} />
      </section>

      <section className="sea relative text-white py-32 md:py-44 overflow-hidden">
        <Bubbles n={12} seed={64} />
        <Emblem className="absolute -end-40 -top-20 w-[600px] opacity-[.05] anim-spin" color="#fff" />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("Our certificates", "شهاداتنا")} lines={[{ t: t("Certified", "معتمدون"), tone: 0 }, { t: t("to the highest standards", "وفق أعلى المعايير"), tone: 1, ind: 8 }]} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {certs.map((c, i) => (
              <Reveal key={c.n} v="tilt" delay={(i % 3) * 0.1}>
                <motion.div whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5 }} transition={{ type: "spring", stiffness: 200 }}>
                  <TornNote seed={180 + i} rotate={[-1, 1, -0.6, 1.2, -1.4, 0.8][i]} bg={i === 5 ? "#ffd400" : "#f2f1f0"}>
                    <div className="p-3 md:p-5 flex gap-5 items-center">
                      {i < 4 && <img src={img[`cert${i + 1}`]} alt="" className="w-20 shadow-lg rotate-3 shrink-0" />}
                      <div>
                        <div className="display text-brand" style={{ ["--fs"]: "3rem" } as React.CSSProperties}>{c.n}</div>
                        <div className="text-navy/80 text-sm mt-1">{t(c.en, c.ar)}</div>
                      </div>
                    </div>
                  </TornNote>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={173} />
      </section>

      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("Product certificates", "شهادات المنتج")} lines={[{ t: t("Responsible", "مسؤولية"), tone: 0 }, { t: t("from sea to shelf", "من البحر إلى الرف"), tone: 1, ind: 10 }]} />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {pcerts.map((c, i) => (
              <Reveal key={c.img} v="zoom" delay={i * 0.1}>
                <motion.div whileHover={{ scale: 1.06, rotate: 3 }} className="text-center">
                  <img src={img[c.img]} alt={c.en} className="w-full max-w-[240px] mx-auto rounded-full shadow-xl" />
                  <div className="font-bold mt-5 text-navy">{t(c.en, c.ar)}</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
