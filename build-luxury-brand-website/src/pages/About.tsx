import { motion } from "framer-motion";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { timeline, values } from "@/lib/data";
import { Blob, TornEdge, TornNote } from "@/components/Torn";
import { Bubbles, Emblem, Kelp, WaveLines } from "@/components/Decor";
import { Parallax, Reveal, Title } from "@/components/Motion";
import { CTA, Icon, PageHero, SectionHead } from "@/components/Shared";

const depts = [["Operations & Maintenance", "التشغيل والصيانة"], ["Marketing", "التسويق"], ["Finance & Accounts", "المالية والحسابات"], ["Supply Chain", "سلسلة الإمداد"], ["Sales", "المبيعات"], ["Human Resources", "الموارد البشرية"], ["Quality Management", "إدارة الجودة"]];

export default function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrow={t("About us", "من نحن")}
        lines={[{ t: t("About", "من نحن"), tone: 1 }, { t: t("Alkhazar", "الخزر"), tone: 0, ind: 12 }]}
        sub={t("A quality-focused seafood processing facility, distributor, importer and exporter — with an eye toward growing in both local and international markets.", "منشأة لمعالجة المأكولات البحرية تركّز على الجودة، وموزّع ومستورد ومصدّر، تتطلع إلى النمو في الأسواق المحلية والدولية.")}
        img={img.hassan}
        seed={5}
        note={<p className="text-[13px] leading-snug">{t("Hassan M. Kofair, who started it all in 1947.", "حسن م. كفير، الذي بدأ كل شيء عام 1947.")}</p>}
      />

      {/* story */}
      <section className="relative bg-paper grain py-16 md:py-28 overflow-hidden">
        <Kelp className="absolute bottom-0 -start-6 h-[300px] opacity-70 hidden md:block" strands={3} color="#9db1e8" color2="#b9c8f0" />
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Title theme="light" fs="clamp(2.8rem, 7vw, 6.5rem)" lines={[{ t: t("From the sea", "من البحر"), tone: 0 }, { t: t("to the world", "إلى العالم"), tone: 1, ind: 8 }]} />
            <div className="mt-10 space-y-5 text-navy/80 lead max-w-xl">
              <Reveal><p>{t("At ALKHAZAR we are experts in bringing exceptional raw materials straight from the sea to the world market. The factory is located near one of the largest sources of seafood in the Middle East — the fish market in Qatif, on the Arabian Gulf coast of the Eastern Province of the Kingdom of Saudi Arabia.", "في الخزر، نحن خبراء في جلب المواد الخام الاستثنائية مباشرة من البحر إلى السوق العالمية. يقع المصنع بالقرب من أحد أكبر مصادر المأكولات البحرية في الشرق الأوسط — سوق السمك في القطيف، على ساحل الخليج العربي بالمنطقة الشرقية من المملكة العربية السعودية.")}</p></Reveal>
              <Reveal delay={0.1}><p>{t("Since the start in 2008, together with skilled fishermen, production facilities and niche suppliers, we have made the path from catch to market as short and efficient as possible.", "منذ انطلاقتنا عام 2008، وبالتعاون مع صيادين مهرة ومرافق إنتاج وموردين متخصصين، جعلنا الطريق من الصيد إلى السوق قصيراً وفعّالاً قدر الإمكان.")}</p></Reveal>
            </div>
          </div>
          <Reveal v="tilt" className="relative">
            <Parallax from={40} to={-40}>
              <Blob src={img.factory} seed={17} float className="aspect-[1/1.1] w-[90%] mx-auto" />
              <WaveLines className="absolute -bottom-6 -start-4 w-[70%] h-14" color="#21409a" />
            </Parallax>
          </Reveal>
        </div>
        <TornEdge pos="bottom" color="#24459f" seed={91} />
      </section>

      {/* vision mission */}
      <section className="sea relative text-white py-28 md:py-40 overflow-hidden">
        <Bubbles n={12} seed={17} />
        <Emblem className="absolute -end-32 top-10 w-[520px] opacity-[.05] anim-spin" color="#fff" />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("The way we ‘sea’ food", "طريقتنا في البحر والغذاء")} lines={[{ t: t("Vision", "الرؤية"), tone: 0 }, { t: t("& mission", "والرسالة"), tone: 1, ind: 10 }]} />
          <div className="grid md:grid-cols-2 gap-10 mt-16">
            {[
              { ic: "target", h: t("Vision", "الرؤية"), p: t("To be the most sought after Seafood Company in the GCC region among customers and employees, while maintaining a highly professional environment in the field.", "أن نكون شركة المأكولات البحرية الأكثر طلباً في منطقة دول مجلس التعاون الخليجي بين العملاء والموظفين، مع الحفاظ على بيئة عمل مهنية رفيعة المستوى في الميدان.") },
              { ic: "leaf", h: t("Mission", "الرسالة"), p: t("To achieve and maintain leadership in producing best quality seafood, and to process our products in a way that is customizable and sustainable.", "تحقيق الريادة في إنتاج أفضل المأكولات البحرية جودةً والحفاظ عليها، ومعالجة منتجاتنا بطريقة قابلة للتخصيص ومستدامة.") },
            ].map((c, i) => (
              <Reveal key={i} v="tilt" delay={i * 0.15}>
                <TornNote seed={50 + i * 7} rotate={i ? 1.2 : -1.2} bg={i ? "#ffd400" : "#f2f1f0"}>
                  <div className="p-3 md:p-6">
                    <Icon name={c.ic} className="w-20 h-20" stroke="#21409a" accent="#21409a" />
                    <h3 className="display text-brand mt-4" style={{ ["--fs" as string]: "4.5rem" }}>{c.h}</h3>
                    <p className="lead mt-3 text-navy">{c.p}</p>
                  </div>
                </TornNote>
              </Reveal>
            ))}
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={93} />
      </section>

      {/* values */}
      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead eyebrow={t("What guides us", "ما يوجّهنا")} lines={[{ t: t("Core", "قيمنا"), tone: 0 }, { t: t("values", "الأساسية"), tone: 1, ind: 10 }]} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {values.map((v, i) => (
              <Reveal key={v.en} delay={(i % 3) * 0.1}>
                <div className="group relative h-full bg-sand hover:bg-brand transition-colors duration-500 p-8 overflow-hidden">
                  <div className="absolute -end-6 -top-10 display text-sun/60 group-hover:text-sun/20 transition-colors" style={{ ["--fs" as string]: "11rem" }}>0{i + 1}</div>
                  <div className="relative">
                    <div className="display text-brand group-hover:text-sun transition-colors" style={{ ["--fs" as string]: "3.6rem" }}>{t(v.en, v.ar)}</div>
                    <p className="mt-4 text-navy/75 group-hover:text-white/90 transition-colors leading-relaxed max-w-xs">{t(v.dEn, v.dAr)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* leadership */}
      <section className="relative bg-paper grain pb-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 space-y-28">
          <SectionHead eyebrow={t("Leadership", "القيادة")} lines={[{ t: t("Words from", "كلمة"), tone: 0 }, { t: t("the top", "القيادة"), tone: 1, ind: 10 }]} />
          {[
            { im: img.chairman, n: t("Ibrahim H. Kofair", "إبراهيم ح. كفير"), r: t("Board Chairman", "رئيس مجلس الإدارة"), seed: 7, bg: "#083050",
              p1: t("We are constantly seeking new ways to innovate and enhance our services to meet the changing demands of the seafood industry. Our organization is guided by principles of excellence, dedication, and a commitment to high ethical standards.", "نسعى باستمرار إلى إيجاد طرق جديدة للابتكار وتحسين خدماتنا لتلبية المتطلبات المتغيرة لقطاع المأكولات البحرية. تستند مؤسستنا إلى مبادئ التميز والتفاني والالتزام بأعلى المعايير الأخلاقية."),
              p2: t("Through our consistent and profitable growth, we strive to create genuine value for our stakeholders, customers, and our great kingdom.", "ومن خلال نمونا المتواصل والمربح، نسعى إلى خلق قيمة حقيقية لأصحاب المصلحة وعملائنا ولمملكتنا العظيمة.") },
            { im: img.ceo, n: t("Hussain H. Kofair", "حسين ح. كفير"), r: t("Chief Executive Officer", "الرئيس التنفيذي"), seed: 12, bg: "#21409a",
              p1: t("At Alkhazar Fisheries Factory, we are committed to enhancing national identity in the seafood industry. We have established a remarkable reputation in the Saudi market and the wide international market, laying the foundations for growth in this sector.", "في مصنع الخزر للأسماك، نلتزم بتعزيز الهوية الوطنية في قطاع المأكولات البحرية. وقد بنينا سمعة متميزة في السوق السعودي والسوق الدولي الواسع، ووضعنا أسس النمو في هذا القطاع."),
              p2: t("We prioritize quality, ensuring that all standards are made with well-planned strategies and globally recognized certifications. Since our inception in 2008, we have consistently proven our reliability as a trusted seafood supplier, importer and exporter.", "نضع الجودة في المقام الأول، ونضمن أن تُنفَّذ جميع المعايير وفق استراتيجيات مخطط لها جيداً وشهادات معترف بها عالمياً. ومنذ انطلاقتنا عام 2008 أثبتنا باستمرار موثوقيتنا كمورّد ومستورد ومصدّر موثوق للمأكولات البحرية.") },
          ].map((p, i) => (
            <div key={i} className={`grid lg:grid-cols-[.8fr_1.2fr] gap-12 items-center `}>
              <Reveal v="tilt" className={`max-w-[420px] mx-auto w-full ${i ? "lg:order-2" : ""}`}><Parallax from={30} to={-30}><Blob src={p.im} seed={p.seed} className="aspect-[1/1.2] w-full" pos="50% 20%" /></Parallax></Reveal>
              <Reveal v={i ? "left" : "right"}>
                <div className="relative">
                  <TornNote seed={70 + i} rotate={i ? 1 : -1} bg={p.bg} color="#fff">
                    <div className="p-3 md:p-8">
                      <div className="display text-sun" style={{ ["--fs" as string]: "4rem" }}>{p.n}</div>
                      <div className="eyebrow text-white/70 mb-5">{p.r}</div>
                      <p className="text-white/90 leading-relaxed">{p.p1}</p>
                      <p className="text-white/90 leading-relaxed mt-4">{p.p2}</p>
                    </div>
                  </TornNote>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* timeline + org */}
      <section className="sea relative text-white py-28 md:py-40 overflow-hidden">
        <TornEdge pos="top" color="#f2f1f0" seed={95} />
        <Bubbles n={10} seed={35} />
        <div className="relative max-w-[1500px] mx-auto px-6 md:px-14">
          <SectionHead theme="dark" eyebrow={t("Kofair Holding Co.", "شركة كفير القابضة")} lines={[{ t: t("Our", "رحلتنا"), tone: 0 }, { t: t("timeline", "عبر الزمن"), tone: 1, ind: 10 }]} />
          <div className="mt-16 relative">
            <div className="absolute start-[7px] md:start-1/2 top-0 bottom-0 w-px bg-white/25" />
            {timeline.map((m, i) => (
              <Reveal key={m.y} v={i % 2 ? "right" : "left"}>
                <div className={`relative grid md:grid-cols-2 gap-6 md:gap-16 mb-10 ps-8 md:ps-0 items-center`}>
                  <span className="absolute start-0 md:start-1/2 top-3 md:-translate-x-1/2 w-4 h-4 rounded-full bg-sun ring-4 ring-brand" />
                  <div className={`${i % 2 ? "md:order-2" : "md:text-end"}`}>
                    <div className="display text-sun" style={{ ["--fs" as string]: "clamp(3.6rem, 6vw, 6rem)" }}>{m.y}</div>
                  </div>
                  <p className={`text-white/85 max-w-sm ${i % 2 ? "md:order-1 md:justify-self-end md:text-end" : ""}`}>{t(m.en, m.ar)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-32">
            <Title theme="dark" fs="clamp(2.6rem, 6vw, 5.5rem)" lines={[{ t: t("Our people", "فريقنا"), tone: 0 }, { t: t("a team that believes in challenges", "فريق يؤمن بالتحديات"), tone: 1 }]} />
            <div className="mt-14 flex flex-col items-center gap-0">
              <Reveal v="zoom"><div className="bg-white text-brand px-8 py-3 display" style={{ ["--fs"]: "1.8rem" } as React.CSSProperties}>{t("Board of Directors", "مجلس الإدارة")}</div></Reveal>
              <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="w-px h-8 bg-white/60 origin-top" />
              <Reveal v="zoom" delay={0.15}><div className="bg-sun text-navy px-8 py-3 display" style={{ ["--fs"]: "1.6rem" } as React.CSSProperties}>{t("CEO Hussain Kofair", "الرئيس التنفيذي حسين كفير")}</div></Reveal>
              <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }} className="w-px h-8 bg-white/60 origin-top" />
              <div className="flex flex-wrap justify-center gap-3 max-w-5xl pt-2 border-t border-white/40">
                {depts.map((d, i) => (
                  <Reveal key={d[0]} delay={0.3 + i * 0.07} v="up"><div className="bg-white/10 border border-white/30 backdrop-blur px-4 py-3 text-sm text-center hover:bg-white hover:text-brand transition-colors">{t(d[0], d[1])}</div></Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
        <TornEdge pos="bottom" color="#f2f1f0" seed={97} />
      </section>

      {/* personality */}
      <section className="relative bg-paper grain py-24 md:py-32 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14">
          <Title theme="light" fs="clamp(3rem, 9vw, 9rem)" lines={[{ t: t("Energetic.", "حيوية."), tone: 0 }, { t: t("Confident.", "ثقة."), tone: 1, ind: 8 }, { t: t("Clean.", "ونقاء."), tone: 0, ind: 16 }]} />
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              [t("We are passionate", "نحن شغوفون"), t("Passion generates excitement for what we do and how we do it. We nurture ideas, inspire excellence and find creative ways to eliminate obstacles for cultivating growth.", "الشغف يولّد الحماس لما نفعله وكيف نفعله. نرعى الأفكار ونلهم التميز ونبتكر طرقاً لإزالة العقبات من أجل النمو.")],
              [t("We solve problems", "نحل المشكلات"), t("Clients trust us to build things that work for their needs and we take that seriously. Our team will overcome obstacles, find solutions and deliver exceptional results.", "يثق بنا العملاء لنبني ما يناسب احتياجاتهم ونأخذ ذلك بجدية. فريقنا يتغلب على العقبات ويجد الحلول ويحقق نتائج استثنائية.")],
              [t("We respect the little details", "نحترم أدق التفاصيل"), t("Every day, in everything we do. Small details make a big impact. We make sure of excellent quality for each product that enters our factory.", "كل يوم وفي كل ما نفعله. التفاصيل الصغيرة تصنع أثراً كبيراً. نحرص على جودة ممتازة لكل منتج يدخل مصنعنا.")],
            ].map((c, i) => (
              <Reveal key={i} v="tilt" delay={i * 0.12}>
                <TornNote seed={110 + i} rotate={[-2, 1.5, -1][i]} bg={["#e7e5e4", "#ffd400", "#21409a"][i]} color={i === 2 ? "#fff" : "#083050"}>
                  <div className="p-3 md:p-5"><div className="display" style={{ ["--fs"]: "2.6rem" } as React.CSSProperties}>{c[0]}</div><p className="mt-3 text-[15px] leading-relaxed">{c[1]}</p></div>
                </TornNote>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 flex flex-wrap gap-3">
            {[["Dynamic", "ديناميكية"], ["Energetic", "حيوية"], ["Fun", "مرحة"], ["Lively", "نابضة"], ["Young", "شابة"], ["Caring", "مهتمة"], ["Proud", "فخورة"], ["Fresh", "طازج"], ["Healthy", "صحي"], ["Safe", "آمن"], ["Natural", "طبيعي"], ["Local", "محلي"], ["Global", "عالمي"]].map((w) => (
              <span key={w[0]} className="px-5 py-2 border border-brand/40 text-brand rounded-full text-sm hover:bg-brand hover:text-white transition-colors">{t(w[0], w[1])}</span>
            ))}
          </Reveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
