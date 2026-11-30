import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { segments } from "@/lib/data";
import { Blob, TornEdge, TornNote } from "@/components/Torn";
import { Bubbles, Emblem } from "@/components/Decor";
import { Parallax, Reveal, Title } from "@/components/Motion";
import { BtnTorn, CTA, Icon, PageHero, SectionHead } from "@/components/Shared";

export default function Services() {
  const { t } = useLang();
  const caps = [
    { ic: "fish", en: "Sourcing", ar: "التوريد", dEn: "Fishermen, fish farms and fish markets — sustainably sourced, temperature-controlled from the first step.", dAr: "من الصيادين ومزارع الأسماك وأسواق السمك — توريد مستدام وتحكم بالحرارة منذ الخطوة الأولى." },
    { ic: "eye", en: "Quality screening", ar: "فحص الجودة", dEn: "Lab tests, cooking evaluations and sensory tastings on random samples of every batch.", dAr: "فحوصات مخبرية وتقييم الطبخ وتذوق حسي لعينات عشوائية من كل دفعة." },
    { ic: "knife", en: "Processing & customisation", ar: "المعالجة والتخصيص", dEn: "Peeling, filleting, portioning and freezing — cut and prepared to your specification.", dAr: "تقشير وتقطيع وتجزئة وتجميد — بالقطع والتجهيز الذي تحتاجه." },
    { ic: "box", en: "Packaging solutions", ar: "حلول التغليف", dEn: "Custom packaging that extends shelf life — using eco-friendly materials and efficient designs.", dAr: "تغليف مخصص يطيل العمر التخزيني — بمواد صديقة للبيئة وتصاميم فعّالة." },
    { ic: "truck", en: "Cold-chain logistics", ar: "اللوجستيات المبرّدة", dEn: "Refrigerated vans and trucks to our customers’ door steps, with cold storage in Riyadh and Jeddah.", dAr: "سيارات وشاحنات مبرّدة إلى أبواب عملائنا، مع وحدات تخزين وتبريد في الرياض وجدة." },
    { ic: "globe", en: "Import & export", ar: "الاستيراد والتصدير", dEn: "A trusted importer and exporter serving local and global customers with diversity and food safety.", dAr: "مستورد ومصدّر موثوق يخدم العملاء المحليين والعالميين بتنوع وسلامة غذاء." },
  ];
  const flow = [
    [t("Tell us what you need", "أخبرنا باحتياجك"), t("Species, cuts, volumes and packaging.", "الأنواع والقطع والكميات والتغليف.")],
    [t("We specify & sample", "نحدد المواصفات ونجهّز العينات"), t("Customised specs and sampling with our QC team.", "مواصفات مخصصة وعينات مع فريق ضبط الجودة.")],
    [t("Production at scale", "الإنتاج بكميات كبيرة"), t("4 production lines, 9,000,000+ kg a year.", "4 خطوط إنتاج، وأكثر من 9,000,000 كجم سنوياً.")],
    [t("Delivered cold", "نوصّل مبرّداً"), t("Refrigerated transport right to your door.", "نقل مبرّد حتى باب منشأتك.")],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("What we do", "ماذا نقدّم")}
        lines={[{ t: t("Our", "خدماتنا"), tone: 1 }, { t: t("services", "من البحر لأعمالك"), tone: 0, ind: 12 }]}
        sub={t("Four business segments, one standard: high-quality seafood, competitive prices, food safety and diversity — for local and global customers.", "أربعة قطاعات أعمال بمعيار واحد: مأكولات بحرية عالية الجودة وأسعار تنافسية وسلامة غذاء وتنوع — للعملاء المحليين والعالميين.")}
        img={img.peeling}
        seed={14}
        imgSeed={30}
      />

      <section className="relative bg-paper grain py-20 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 space-y-32">
          {segments.map((s, i) => (
            <div key={s.k} className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div className={i % 2 ? "lg:order-2" : ""}>
                <Reveal v="tilt">
                  <Parallax from={30} to={-30} className="relative">
                    <Blob src={img[s.img]} seed={i * 4 + 3} float className="aspect-[1/1] w-[85%] max-w-[520px] mx-auto" />
                    <div className="absolute -top-8 start-2 display text-sun/90" style={{ ["--fs"]: "9rem", textShadow: "0 6px 0 rgba(33,64,154,.15)" } as React.CSSProperties}>0{i + 1}</div>
                  </Parallax>
                </Reveal>
              </div>
              <div>
                <Title theme="light" fs="clamp(3rem, 7vw, 6.5rem)" lines={[{ t: t(s.en, s.ar), tone: i % 2 ? 1 : 0 }]} />
                <Reveal delay={0.2}><p className="lead text-navy/80 mt-6 max-w-lg">{t(s.dEn, s.dAr)}</p></Reveal>
                <Reveal delay={0.3} className="flex flex-wrap gap-2 mt-6">
                  {(t("en", "ar") === "en" ? s.tags : s.tagsAr).map((g) => <span key={g} className="px-4 py-2 bg-sand text-sm text-brand">{g}</span>)}
                </Reveal>
                <Reveal delay={0.4} className="mt-8"><BtnTorn to="/contact" seed={i + 3}>{t("Request a quote", "اطلب عرض سعر")}</BtnTorn></Reveal>
              </div>
            </div>
          ))}
        </div>
        <TornEdge pos="bottom" color="#24459f" seed={121} />
      </section>

      <section className="sea relative text-white py-32 md:py-44 overflow-hidden">
        <Bubbles n={14} seed={44} />
        <Emblem className="absolute -start-40 bottom-0 w-[560px] opacity-[.05] anim-spin" color="#fff" />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("End to end", "من البداية للنهاية")} lines={[{ t: t("Seafood solutions", "حلول بحرية"), tone: 0 }, { t: t("from sea to shelf", "من البحر إلى الرف"), tone: 1, ind: 8 }]} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {caps.map((c, i) => (
              <Reveal key={c.en} delay={(i % 3) * 0.1} v="tilt">
                <TornNote seed={140 + i} rotate={[-1.5, 1, -0.5, 1.2, -1, 0.8][i]} bg={i % 3 === 1 ? "#ffd400" : "#f2f1f0"}>
                  <div className="p-3 md:p-4">
                    <Icon name={c.ic} className="w-16 h-16" stroke="#21409a" accent="#21409a" />
                    <h3 className="display text-brand mt-3" style={{ ["--fs"]: "2.6rem" } as React.CSSProperties}>{t(c.en, c.ar)}</h3>
                    <p className="text-navy/80 mt-2 text-[15px] leading-relaxed">{t(c.dEn, c.dAr)}</p>
                  </div>
                </TornNote>
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={123} />
      </section>

      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("How we work with you", "كيف نعمل معك")} lines={[{ t: t("Four steps", "أربع خطوات"), tone: 0 }, { t: t("to your table", "إلى مائدتك"), tone: 1, ind: 10 }]} />
          <div className="grid md:grid-cols-4 gap-6 mt-16">
            {flow.map((f, i) => (
              <Reveal key={i} delay={i * 0.12}>
                <div className="relative border-t-4 border-brand pt-6">
                  <div className="display text-sun" style={{ ["--fs"]: "6rem", WebkitTextStroke: "2px #21409a" } as React.CSSProperties}>0{i + 1}</div>
                  <h3 className="font-bold text-lg text-navy mt-2">{f[0]}</h3>
                  <p className="text-navy/70 mt-2 text-[15px]">{f[1]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
