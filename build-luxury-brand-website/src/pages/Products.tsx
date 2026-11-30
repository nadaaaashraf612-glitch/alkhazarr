import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useLang } from "@/lib/i18n";
import { img } from "@/lib/assets";
import { cats, originAr, products, subAr, type Product } from "@/lib/data";
import { Blob } from "@/components/Torn";
import { Reveal, Title } from "@/components/Motion";
import { CTA, PageHero } from "@/components/Shared";

function Card({ p, i }: { p: Product; i: number }) {
  const { t, lang } = useLang();
  const primary = lang === "ar" ? p.ar || p.en : p.en;
  const secondary = lang === "ar" ? (p.ar ? p.en : null) : p.ar;
  const origins = (p.origin || "").split(",").map((o) => o.trim()).filter(Boolean);
  return (
    <motion.div layout initial={{ opacity: 0, y: 40, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.6, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }} className="group relative bg-white hover:bg-brand hover:text-white transition-colors duration-500 p-6 pt-7 overflow-hidden shadow-[0_6px_0_#e7e5e4] hover:shadow-[0_6px_0_#ffd400] hover:-translate-y-1">
      <span className="absolute top-0 start-0 h-1 w-0 bg-sun group-hover:w-full transition-all duration-700" />
      {p.status && <span className="absolute top-3 end-3 bg-sun text-navy text-[10px] px-2 py-1 tracking-wide">{t("NEW · R&D", "جديد · قيد التطوير")}</span>}
      <h4 className="font-bold text-[17px] leading-snug pe-14">{primary}</h4>
      {secondary && <div className="text-sm mt-1 opacity-70" dir={lang === "ar" ? "ltr" : "rtl"} style={{ textAlign: "start", fontFamily: lang === "ar" ? "AKHelv" : "AKSomar" }}>{secondary}</div>}
      {p.local && <div className="text-xs mt-2 text-brand group-hover:text-sun tracking-wide">{t("Local name", "الاسم المحلي")}: {p.local}</div>}
      {p.sci && <div className="text-xs italic opacity-60 mt-1" dir="ltr" style={{ textAlign: "start" }}>{p.sci}</div>}
      <div className="flex flex-wrap gap-1.5 mt-4">
        {origins.map((o) => <span key={o} className="text-[11px] px-2.5 py-1 bg-sand text-navy">{lang === "ar" ? originAr[o] || o : o}</span>)}
        {p.size && <span className="text-[11px] px-2.5 py-1 bg-[#dfe7f7] text-brand">{p.size}</span>}
      </div>
    </motion.div>
  );
}

export default function Products() {
  const { t, lang } = useLang();
  const [sp, setSp] = useSearchParams();
  const active = sp.get("c") || "all";
  const [q, setQ] = useState("");
  const setCat = (k: string) => setSp(k === "all" ? {} : { c: k });

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return products.filter((p) => (active === "all" || p.cat === active) && (!s || [p.en, p.ar, p.local, p.sci, p.sub].some((x) => x && x.toLowerCase().includes(s))));
  }, [active, q]);
  const groups = cats.map((c) => ({ c, subs: [...new Set(list.filter((p) => p.cat === c.key).map((p) => p.sub))] })).filter((g) => g.subs.length);

  return (
    <>
      <PageHero
        eyebrow={t("Seafood catalogue", "كتالوج المأكولات البحرية")}
        lines={[{ t: t("Our", "منتجاتنا"), tone: 1 }, { t: t("seafood", "البحرية"), tone: 0, ind: 12 }]}
        sub={t("110+ products — fresh, frozen, processed and customised. From Hamour and Kanad of the Gulf to Atlantic salmon, lobster and gyoza.", "أكثر من 110 منتجات — طازجة ومجمدة ومُعالجة ومُخصّصة. من هامور وكنعد الخليج إلى السالمون الأطلسي والكركند والجيوزا.")}
        img={img.fish}
        seed={9}
        imgSeed={21}
      />
      <section className="relative bg-paper grain pb-32 -mt-1">
        <div className="sticky top-[76px] md:top-[88px] z-30 bg-paper/90 backdrop-blur border-b border-sand">
          <div className="max-w-[1500px] mx-auto px-6 md:px-14 py-4 flex flex-col lg:flex-row gap-4 lg:items-center">
            <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 flex-1">
              {[{ key: "all", en: "All", ar: "الكل" }, ...cats].map((c) => (
                <button key={c.key} onClick={() => setCat(c.key)} className={`shrink-0 px-5 h-11 text-sm transition-all ${active === c.key ? "bg-brand text-white" : "bg-sand text-navy hover:bg-sun"}`}>{t(c.en, c.ar)}</button>
              ))}
            </div>
            <div className="relative lg:w-72">
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("Search products…", "ابحث عن منتج…")} className="w-full h-11 ps-11 pe-4 bg-white border border-sand focus:border-brand outline-none text-sm" />
              <svg className="absolute start-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8" cy="8" r="6" /><path d="M13 13l5 5" /></svg>
            </div>
          </div>
        </div>

        <div className="max-w-[1500px] mx-auto px-6 md:px-14 pt-16 space-y-28">
          {groups.length === 0 && <div className="text-center py-24 text-navy/60 text-lg">{t("No products match your search.", "لا توجد منتجات مطابقة لبحثك.")}</div>}
          <AnimatePresence mode="popLayout">
            {groups.map(({ c, subs }, gi) => (
              <motion.section key={c.key} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="grid md:grid-cols-[1fr_auto] gap-8 items-end mb-12">
                  <div>
                    <Title theme="light" fs="clamp(2.6rem, 6.5vw, 6rem)" lines={[{ t: t(c.en, c.ar), tone: gi % 2 ? 1 : 0 }]} />
                    <Reveal delay={0.2}><p className="lead max-w-xl text-navy/75 mt-4">{t(c.blurbEn, c.blurbAr)}</p></Reveal>
                  </div>
                  <Reveal v="zoom" className="w-36 h-36 md:w-52 md:h-52 hidden sm:block"><Blob src={img[c.img]} seed={gi * 5 + 1} float className="w-full h-full" /></Reveal>
                </div>
                {subs.map((s) => (
                  <div key={s} className="mb-12">
                    <div className="flex items-center gap-4 mb-5">
                      <h3 className="font-bold text-brand text-lg">{lang === "ar" ? subAr[s] || s : s}</h3>
                      <span className="flex-1 h-px bg-brand/20" />
                      <span className="text-xs text-navy/50">{list.filter((p) => p.sub === s).length}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                      {list.filter((p) => p.sub === s).map((p, i) => <Card key={p.en + p.size + i} p={p} i={i} />)}
                    </div>
                  </div>
                ))}
              </motion.section>
            ))}
          </AnimatePresence>
        </div>
      </section>
      <CTA />
    </>
  );
}
