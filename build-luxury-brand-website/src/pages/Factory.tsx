import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { Blob, TornEdge, TornNote } from "@/components/Torn";
import { Bubbles, Kelp, WaveLines } from "@/components/Decor";
import { Counter, Parallax, Reveal, Title } from "@/components/Motion";
import { CTA, Icon, PageHero, SectionHead } from "@/components/Shared";

export default function Factory() {
  const { t } = useLang();
  const process = [
    [t("Sources", "المصادر"), t("Fisherman, fish market, fish farms", "الصيادون وسوق السمك ومزارع الأسماك")],
    [t("Quality screening", "فحص الجودة"), t("Selection by trained buyers", "اختيار بواسطة مشترين مدرّبين")],
    [t("Delivered to factory", "التوصيل للمصنع"), t("In refrigerated trucks", "عبر شاحنات مبرّدة")],
    [t("Screening & grading", "الفحص والتصنيف"), t("Quality screening and grading", "تدقيق وفحص الجودة")],
    [t("Processing", "المعالجة"), t("Peeling, filleting, freezing", "تقشير وتقطيع وتجميد")],
    [t("Packaging", "التغليف"), t("Designed for extended shelf life", "مصمم لإطالة العمر التخزيني")],
    [t("Final product", "المنتج النهائي"), t("Fresh & frozen, customised", "طازج ومجمد ومُخصّص")],
    [t("Delivery", "التوصيل"), t("Refrigerated vans and trucks to the customer’s door", "سيارات وشاحنات مبرّدة إلى باب العميل")],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("Processing", "المعالجة")}
        lines={[{ t: t("Inside", "داخل"), tone: 1 }, { t: t("the factory", "المصنع"), tone: 0, ind: 12 }]}
        sub={t("We elevate seafood processing to an art form — setting the standard for taste and sustainability in the industry.", "نرتقي بمعالجة المأكولات البحرية إلى مستوى الفن، ونضع معياراً للمذاق والاستدامة في القطاع.")}
        img={img.factory}
        seed={22}
        imgSeed={13}
        note={<p className="text-[13px]">{t("4 production lines · 110+ products", "4 خطوط إنتاج · +110 منتج")}</p>}
      />

      <section className="relative bg-paper grain py-20 md:py-28 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("Production capability", "القدرة الإنتاجية")} lines={[{ t: t("Built for", "مصمم من أجل"), tone: 0 }, { t: t("scale & speed", "الحجم والسرعة"), tone: 1, ind: 10 }]} />
          <div className="grid md:grid-cols-3 gap-6 mt-14">
            {[[2000, t("Peeling", "التقشير"), "fish"], [3000, t("Filleting", "التقطيع"), "knife"], [45000, t("Freezing", "التجميد"), "snow"]].map((c, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className="relative bg-brand text-white p-8 overflow-hidden group">
                  <WaveLines className="absolute bottom-0 inset-x-0 w-full h-12 opacity-40" color="#ffd400" width={3} />
                  <Icon name={c[2] as string} className="w-14 h-14" stroke="#fff" accent="#ffd400" />
                  <div className="display text-sun mt-3" style={{ ["--fs"]: "3rem" } as React.CSSProperties}>{c[1]}</div>
                  <div className="display" style={{ ["--fs"]: "5.4rem" } as React.CSSProperties}><Counter to={c[0] as number} /></div>
                  <div className="text-white/70 text-sm pb-8">{t("Kg / day", "كجم / يوم")}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {[[75, "+", t("Years of experience", "سنة خبرة")], [110, "+", t("Seafood products", "منتج بحري")], [4, "", t("Production lines", "خطوط إنتاج")], [9000000, "+", t("Kg / year", "كجم / سنة")]].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}><div className="border-t-4 border-sun pt-4"><div className="display text-brand" style={{ ["--fs"]: "4.4rem" } as React.CSSProperties}><Counter to={s[0] as number} suffix={s[1] as string} /></div><div className="text-navy/70 text-sm">{s[2]}</div></div></Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#24459f" seed={131} />
      </section>

      <section className="sea relative text-white py-32 md:py-44 overflow-hidden">
        <Bubbles n={12} seed={51} />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("Production process", "مراحل الإنتاج")} lines={[{ t: t("Eight steps", "ثماني خطوات"), tone: 0 }, { t: t("source to doorstep", "من المصدر للباب"), tone: 1, ind: 8 }]} />
          <Reveal v="tilt" className="mt-14">
            <TornNote seed={151} bg="#f2f1f0" rotate={-0.8}><img src={img.process_chart} alt={t("Production process chart", "مخطط عملية الإنتاج")} className="w-full" /></TornNote>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 mt-16">
            {process.map((p, i) => (
              <Reveal key={i} delay={(i % 4) * 0.1}>
                <div className="flex gap-4">
                  <div className="display text-sun shrink-0" style={{ ["--fs"]: "4.6rem" } as React.CSSProperties}>{i + 1}</div>
                  <div className="pt-2"><div className="font-bold">{p[0]}</div><div className="text-white/70 text-sm mt-1 leading-snug">{p[1]}</div></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={133} />
      </section>

      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <Kelp className="absolute bottom-0 -end-6 h-[300px] opacity-70 hidden md:block" strands={3} flip color="#9db1e8" color2="#b9c8f0" />
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 space-y-32">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <Reveal v="tilt"><Parallax from={30} to={-30}><Blob src={img.mangrove} seed={19} float className="aspect-[1/1.15] w-[80%] max-w-[480px] mx-auto" /></Parallax></Reveal>
            <div>
              <Title theme="light" fs="clamp(2.8rem, 6.5vw, 6rem)" lines={[{ t: t("Sustainability", "نهج"), tone: 0 }, { t: t("approach", "الاستدامة"), tone: 1, ind: 10 }]} />
              <Reveal delay={0.2}><p className="lead text-navy/80 mt-8 max-w-xl">{t("At ALKHAZAR, we ensure the security and stable supply of high-quality seafood. We ensure locally and internationally certified sustainable fishing methods to protect all resources.", "في الخزر نضمن أمن واستقرار إمدادات المأكولات البحرية عالية الجودة. ونعتمد أساليب صيد مستدامة معتمدة محلياً ودولياً لحماية جميع الموارد.")}</p></Reveal>
              <Reveal delay={0.3}><p className="lead text-navy/80 mt-4 max-w-xl">{t("We also collaborate with suppliers who share our commitment to sustainability. Through certified fishing practices and sustainable fishing and aquaculture certifications, our products meet the highest environmental standards.", "كما نتعاون مع موردين يشاركوننا الالتزام بالاستدامة. ومن خلال ممارسات صيد معتمدة وشهادات الصيد والاستزراع المستدام، تلتزم منتجاتنا بأعلى المعايير البيئية.")}</p></Reveal>
            </div>
          </div>
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="lg:order-1">
              <Title theme="light" fs="clamp(2.8rem, 6.5vw, 6rem)" lines={[{ t: t("Proudly", "فخورون"), tone: 1 }, { t: t("local talent", "بالكفاءات المحلية"), tone: 0, ind: 10 }]} />
              <Reveal delay={0.2}><p className="lead text-navy/80 mt-8 max-w-xl">{t("We are proud of hiring local talents. We believe in investing in our community by employing skilled individuals who uphold our high standards of quality. By focusing on local recruitment, we support economic growth and maintain excellence in our operations.", "نفخر بتوظيف الكفاءات المحلية. ونؤمن بالاستثمار في مجتمعنا عبر توظيف أفراد مهرة يحافظون على معايير الجودة العالية لدينا. وبتركيزنا على التوطين ندعم النمو الاقتصادي ونحافظ على التميز في عملياتنا.")}</p></Reveal>
            </div>
            <Reveal v="tilt" className="lg:order-2"><Parallax from={30} to={-30}><Blob src={img.worker} seed={27} float className="aspect-[1/1.1] w-[80%] max-w-[480px] mx-auto" pos="60% 30%" /></Parallax></Reveal>
          </div>
        </div>
      </section>

      <section className="relative bg-paper grain pb-24 overflow-hidden">
        <div className="max-w-[1500px] mx-auto px-6 md:px-14 grid md:grid-cols-2 gap-8">
          {[[img.map_gulf, "#ffd400", t("Right by the sea", "على شاطئ البحر مباشرة"), 5], [img.map_kingdom, "#fff", t("All over the Kingdom", "في كل أنحاء المملكة"), 8]].map((m, i) => (
            <Reveal key={i} v="tilt" delay={i * 0.15}>
              <TornNote seed={160 + i} bg={m[1] as string} rotate={i ? 1 : -1}><div className="-m-3"><img src={m[0] as string} alt="" className="w-full mix-blend-multiply" /></div></TornNote>
              <div className="eyebrow text-brand mt-4 text-center">{m[2]}</div>
            </Reveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
