import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { TornNote } from "@/components/Torn";
import { Reveal } from "@/components/Motion";
import { BtnTorn, PageHero } from "@/components/Shared";
import { Emblem } from "@/components/Decor";

export default function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const fld = "w-full bg-transparent border-b-2 border-navy/25 focus:border-brand outline-none py-3 text-navy placeholder:text-navy/40 transition-colors";
  const info = [
    [t("Factory & Headquarters", "المصنع والمقر الرئيسي"), t("Qatif — Eastern Province, Kingdom of Saudi Arabia. Right by the Arabian Gulf, next to the Qatif fish market.", "القطيف — المنطقة الشرقية، المملكة العربية السعودية. على ساحل الخليج العربي بجوار سوق السمك في القطيف.")],
    [t("Cold storage units", "وحدات التخزين والتبريد"), t("Riyadh · Jeddah", "الرياض · جدة")],
    [t("Logistics", "اللوجستيات"), t("Dammam airport, port and road — refrigerated vans and trucks.", "مطار الدمام والميناء والطرق — سيارات وشاحنات مبرّدة.")],
    [t("Website", "الموقع الإلكتروني"), "www.alkhazar.com"],
  ];
  return (
    <>
      <PageHero
        eyebrow={t("Contact us", "تواصل معنا")}
        lines={[{ t: t("Let’s", "تواصل"), tone: 1 }, { t: t("talk seafood", "معنا"), tone: 0, ind: 12 }]}
        sub={t("Wholesale, industrial, retail or food service — tell us what you need and our team will get back to you.", "جملة أو صناعي أو تجزئة أو خدمات أغذية — أخبرنا باحتياجك وسيعود إليك فريقنا.")}
        img={img.ev3}
        seed={36}
        imgSeed={9}
      />
      <section className="relative bg-paper grain pt-10 pb-40 overflow-hidden">
        <div className="relative z-[2] max-w-[1500px] mx-auto px-6 md:px-14 grid lg:grid-cols-[1.2fr_1fr] gap-16">
          <Reveal v="up">
            <div className="relative min-h-[560px]">
              <AnimatePresence mode="wait">
                {!sent ? (
                  <motion.form key="f" exit={{ opacity: 0, y: -30 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-8">
                    <div className="grid sm:grid-cols-2 gap-8">
                      <input required className={fld} placeholder={t("Full name", "الاسم الكامل")} />
                      <input className={fld} placeholder={t("Company", "الشركة")} />
                      <input required type="email" className={fld} placeholder={t("Email", "البريد الإلكتروني")} dir="ltr" style={{ textAlign: "start" }} />
                      <input className={fld} placeholder={t("Phone", "رقم الجوال")} dir="ltr" style={{ textAlign: "start" }} />
                    </div>
                    <select className={fld} defaultValue="">
                      <option value="" disabled>{t("I’m interested in…", "أنا مهتم بـ…")}</option>
                      <option>{t("Wholesale", "الجملة")}</option>
                      <option>{t("Industrial", "الصناعي")}</option>
                      <option>{t("Retail", "التجزئة")}</option>
                      <option>{t("Food Services", "خدمات الأغذية")}</option>
                      <option>{t("Other", "أخرى")}</option>
                    </select>
                    <textarea required rows={5} className={fld} placeholder={t("Tell us about your needs — species, cuts, volumes…", "أخبرنا باحتياجك — الأنواع والقطع والكميات…")} />
                    <BtnTorn onClick={() => {}} seed={44}>{t("Send message", "إرسال الرسالة")}</BtnTorn>
                    <button type="submit" className="absolute opacity-0 w-0 h-0" aria-hidden tabIndex={-1} />
                  </motion.form>
                ) : (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.8, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: "spring" }}>
                    <TornNote bg="#ffd400" seed={55} rotate={-2}>
                      <div className="p-6 md:p-10 text-center">
                        <Emblem className="w-24 mx-auto anim-bob" color="#21409a" />
                        <div className="display text-brand mt-4" style={{ ["--fs"]: "4rem" } as React.CSSProperties}>{t("Thank you!", "شكراً لكم!")}</div>
                        <p className="mt-3 text-navy">{t("Your message is on its way. The Alkhazar team will be in touch soon.", "رسالتكم في الطريق. سيتواصل معكم فريق الخزر قريباً.")}</p>
                        <button onClick={() => setSent(false)} className="mt-6 underline text-brand">{t("Send another", "إرسال رسالة أخرى")}</button>
                      </div>
                    </TornNote>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
          <div className="space-y-6">
            {info.map((i, k) => (
              <Reveal key={k} v="right" delay={k * 0.1}>
                <div className="border-s-4 border-sun ps-5">
                  <div className="eyebrow text-brand">{i[0]}</div>
                  <div className="text-navy/85 mt-1 leading-relaxed" dir={k === 3 ? "ltr" : undefined} style={k === 3 ? { textAlign: "start" } : undefined}>{i[1]}</div>
                </div>
              </Reveal>
            ))}
            <Reveal v="tilt" delay={0.3}><TornNote bg="#ffd400" seed={66} rotate={1.5}><div className="-m-3"><img src={img.map_gulf} alt="" className="w-full mix-blend-multiply" /></div></TornNote></Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
