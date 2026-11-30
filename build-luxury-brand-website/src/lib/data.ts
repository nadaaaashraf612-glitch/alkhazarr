import catalog from "./catalog.json";

export type Product = { cat: string; sub: string; en: string; local: string | null; ar: string | null; sci: string | null; origin: string | null; size: string | null; status: string | null };
export const products = catalog as Product[];

export const cats = [
  { key: "Wild Gulf Fish", en: "Wild Gulf Fish", ar: "أسماك الخليج البرية", img: "fish", blurbEn: "Hamour, Shaour, Kanad, Zubaidi — the daily catch of the Arabian Gulf, selected by our buyers at the source.", blurbAr: "هامور وشعري وكنعد وزبيدي — صيد الخليج العربي اليومي، يختاره مشترونا من المصدر مباشرة." },
  { key: "Farmed Fish", en: "Farmed Fish", ar: "أسماك المزارع", img: "salmon", blurbEn: "Saudi-farmed barramundi and sea bream, alongside imported Atlantic salmon and European sea bass.", blurbAr: "عروس وسيبريم من المزارع السعودية، إلى جانب السالمون الأطلسي والقاروص الأوروبي المستورد." },
  { key: "Shrimp and Crustaceans", en: "Shrimp & Crustaceans", ar: "الروبيان والقشريات", img: "crab", blurbEn: "Gulf shrimp, farmed vannamei, lobsters and blue swimming crab — peeled, graded and frozen on site.", blurbAr: "روبيان الخليج والفانامي المستزرع والكركند وقباقب البحر — تقشير وتصنيف وتجميد داخل المصنع." },
  { key: "Squid and Cuttlefish", en: "Squid & Cuttlefish", ar: "الحبار والسبيط", img: "squid", blurbEn: "Whole, tubes, rings and strips of squid and cuttlefish for kitchens and manufacturers.", blurbAr: "حبار وسبيط كامل وأنابيب وحلقات وشرائح للمطابخ والمصانع." },
  { key: "Shellfish and Roe", en: "Shellfish & Roe", ar: "الرخويات والبيض", img: "oyster", blurbEn: "Mussels, oysters and premium roe — tobikko, masago, caviar and ikura.", blurbAr: "بلح البحر والمحار وأفخر أنواع البيض — توبيكو وماساغو وكافيار وإيكورا." },
  { key: "International Frozen Range", en: "International Frozen Range", ar: "المجمدات العالمية", img: "market", blurbEn: "Whitefish, fillets, tuna and smoked mackerel from the world’s best fisheries.", blurbAr: "أسماك بيضاء وفيليه وتونة وماكريل مدخن من أفضل مصائد العالم." },
  { key: "Value-Added and Ready-to-Cook", en: "Value-Added & Ready-to-Cook", ar: "القيمة المضافة وجاهز للطبخ", img: "breaded", blurbEn: "Salmon burgers, breaded and battered ranges and gyoza — convenience from the sea.", blurbAr: "برجر السالمون ومنتجات مغلّفة بالبقسماط والعجين وجيوزا — سهولة من البحر." },
];

export const subAr: Record<string, string> = {
  Groupers: "الهامور", "Emperors, Snappers and Breams": "الشعري والحمراء والدنيس", "Pelagic and Game Fish": "الأسماك السطحية والرياضية", "Pomfrets and Everyday Fish": "الزبيدي والأسماك اليومية",
  "Saudi Farmed": "مزارع سعودية", "Imported Farmed": "مزارع مستوردة", Shrimp: "الروبيان", Lobster: "الكركند", Crab: "السلطعون", Cuttlefish: "السبيط", Squid: "الحبار",
  "Mussels and Oysters": "بلح البحر والمحار", "Caviar and Roe": "الكافيار والبيض", "Whitefish and Fillets": "الأسماك البيضاء والفيليه", "Mackerel and Smoked Fish": "الماكريل والأسماك المدخنة", Tuna: "التونة",
  "Salmon Range": "تشكيلة السالمون", "Breaded and Battered": "مغلّف بالبقسماط والعجين", Dumplings: "الدمبلنغ",
};
export const originAr: Record<string, string> = { Saudi: "السعودية", UAE: "الإمارات", Oman: "عُمان", Norway: "النرويج", Imported: "مستورد", Canada: "كندا", Scotland: "اسكتلندا" };

export const steps = [
  { img: "iso_source", n: "01", en: "Source", ar: "المصدر", bgc: "#e7e5e4", depth: 5,
    pEn: "Fishermen, fish farms and fish markets. We choose the ways that protect the long-term future of species, the care of the oceans and the livelihoods of fishery communities — with controlled temperature at every step from source to factory.",
    pAr: "الصيادون ومزارع الأسماك وأسواق السمك. نختار الطرق التي تحمي مستقبل الأنواع البحرية وسلامة المحيطات ومعيشة المجتمعات المعتمدة على الصيد — مع درجة حرارة مضبوطة في كل خطوة من المصدر حتى المصنع." },
  { img: "iso_quality", n: "02", en: "Quality screening", ar: "فحص الجودة", bgc: "#ffd400", depth: 20,
    pEn: "Trained buyers select the finest seafood. Our QC team oversees every stage, with random sampling, lab tests, cooking evaluations and sensory tastings to guarantee the highest quality.",
    pAr: "مشترون مدرّبون يختارون أجود المأكولات البحرية، وفريق ضبط الجودة يشرف على كل مرحلة، مع عينات عشوائية وفحوصات مخبرية وتقييم الطبخ والتذوق الحسي لضمان أعلى جودة." },
  { img: "iso_process", n: "03", en: "Processing", ar: "المعالجة", bgc: "#21409a", depth: 45,
    pEn: "A culture of process built around safety, hygiene, quality, customised products and efficiency. Every machine is designed so that cleaning is easy and effective.",
    pAr: "ثقافة عمل قائمة على السلامة والنظافة والجودة والمنتجات المخصّصة والكفاءة. جميع المعدات مصممة لتسهيل التنظيف بكفاءة وفاعلية." },
  { img: "iso_pack", n: "04", en: "Packaging", ar: "التغليف", bgc: "#e7e5e4", depth: 70,
    pEn: "Packaging solutions designed to extend shelf life so that products stay fresh and flavourful for longer — using eco-friendly materials and efficient designs.",
    pAr: "حلول تغليف مصممة لإطالة العمر التخزيني للمنتجات لتبقى طازجة ولذيذة لفترة أطول — بمواد صديقة للبيئة وتصاميم عالية الكفاءة." },
  { img: "iso_final", n: "05", en: "Final product", ar: "المنتج النهائي", bgc: "#ffd400", depth: 100,
    pEn: "The moment where it all pays off. The final product arrives at its destination fresh or frozen, processed and customised — delivered in refrigerated vans and trucks to our customers’ door.",
    pAr: "اللحظة التي تثمر فيها كل الجهود. يصل المنتج النهائي إلى وجهته طازجاً أو مجمداً، مُعالجاً ومُخصّصاً، عبر شاحنات وسيارات مبرّدة إلى باب العميل." },
];

export const timeline = [
  { y: "1947", en: "Hassan M. Kofair founds the family seafood business in Qatif.", ar: "حسن م. كفير يؤسس تجارة المأكولات البحرية العائلية في القطيف." },
  { y: "1990", en: "Establishment of Ali Hassan Kofair Trading Co.", ar: "تأسيس شركة علي حسن كفير التجارية." },
  { y: "2008", en: "Establishment of Bahr Al Khazar Fisheries Factory Co.", ar: "تأسيس شركة مصنع بحر الخزر للأسماك." },
  { y: "2020", en: "Establishment of Mejdaf for Seafood Co.", ar: "تأسيس شركة مجداف للمأكولات البحرية." },
  { y: "2021", en: "Establishment of Tackle Boks Restaurant.", ar: "تأسيس مطعم تاكل بوكس." },
  { y: "2022", en: "Acquisition of Kilo Samak Co.", ar: "الاستحواذ على شركة كيلو سمك." },
  { y: "2023", en: "Establishment of Kofair Holding Co.", ar: "تأسيس شركة كفير القابضة." },
];

export const values = [
  { en: "Respect", ar: "الاحترام", dEn: "The trust and respect we have for each other infuse passion and productivity into everything we do.", dAr: "الثقة والاحترام المتبادلان بيننا يبثّان الشغف والإنتاجية في كل ما نقوم به." },
  { en: "Integrity", ar: "النزاهة", dEn: "Our behaviours are based on the highest ethical standards, for the benefit of all our stakeholders.", dAr: "تستند سلوكياتنا إلى أعلى المعايير الأخلاقية، لمصلحة جميع أصحاب المصلحة." },
  { en: "Equality", ar: "المساواة", dEn: "We respect and value people of all backgrounds, which contribute to creating an equal workplace.", dAr: "نحترم ونقدّر الأشخاص من جميع الخلفيات، مما يسهم في بناء بيئة عمل متكافئة." },
  { en: "Diversity", ar: "التنوع", dEn: "Whether through the diversity of ideas, thoughts, skills, knowledge, geography, background or cultures.", dAr: "سواء في تنوع الأفكار والمهارات والمعرفة والجغرافيا والخلفيات والثقافات." },
  { en: "Excellence", ar: "التميز", dEn: "We strive to achieve and deliver excellence in all our endeavours.", dAr: "نسعى لتحقيق التميز وتقديمه في كل ما نقوم به." },
  { en: "Freedom", ar: "الحرية", dEn: "Like the sea, with limitless possibilities.", dAr: "كالبحر، بإمكانات لا حدود لها." },
];

export const segments = [
  { k: "wholesale", en: "Wholesale", ar: "الجملة", img: "market", dEn: "Bulk supply of fresh and frozen seafood to markets, distributors and traders across the Kingdom — in refrigerated trucks with full temperature control.", dAr: "توريد بالجملة للمأكولات البحرية الطازجة والمجمدة للأسواق والموزعين والتجار في أنحاء المملكة — بشاحنات مبرّدة وتحكم كامل في درجة الحرارة.", tags: ["Fresh & frozen", "Refrigerated fleet", "Kingdom-wide"], tagsAr: ["طازج ومجمد", "أسطول مبرّد", "في كل المملكة"] },
  { k: "industrial", en: "Industrial", ar: "الصناعي", img: "peeling", dEn: "Customised processing for manufacturers and large kitchens: peeling, filleting, portioning and freezing to your specification, at scale.", dAr: "معالجة مخصّصة للمصانع والمطابخ الكبرى: تقشير وتقطيع وتجزئة وتجميد وفق مواصفاتك وبكميات كبيرة.", tags: ["Peeling", "Filleting", "IQF freezing"], tagsAr: ["تقشير", "تقطيع فيليه", "تجميد IQF"] },
  { k: "retail", en: "Retail", ar: "التجزئة", img: "squid", dEn: "Retail-ready packs for supermarkets and hypermarkets — consistent quality, extended shelf life and packaging designed for the shelf.", dAr: "عبوات جاهزة للبيع لسلاسل السوبرماركت والهايبرماركت — جودة ثابتة وعمر تخزيني ممتد وتغليف مصمم للرفوف.", tags: ["Retail packs", "Private label", "Long shelf life"], tagsAr: ["عبوات تجزئة", "علامة خاصة", "عمر تخزيني طويل"] },
  { k: "foodservice", en: "Food Services", ar: "خدمات الأغذية", img: "shrimp", dEn: "Seafood solutions for restaurants, hotels, caterers and institutions — reliable supply, precise cuts and the diversity chefs need.", dAr: "حلول مأكولات بحرية للمطاعم والفنادق والتموين والمؤسسات — إمداد موثوق وقطع دقيقة وتنوع يحتاجه الطهاة.", tags: ["Chefs’ cuts", "Catering", "Reliable supply"], tagsAr: ["قطع للطهاة", "تموين", "إمداد موثوق"] },
];

export const certs = [
  { n: "FSSC 22000", en: "Food safety system certification", ar: "شهادة نظام سلامة الغذاء" },
  { n: "HACCP", en: "Hazard analysis & critical control points", ar: "تحليل المخاطر ونقاط التحكم الحرجة" },
  { n: "ISO 22000:2018", en: "Food safety management", ar: "إدارة سلامة الغذاء" },
  { n: "ISO 9001:2015", en: "Quality management", ar: "إدارة الجودة" },
  { n: "SAUDI MADE", en: "Proudly made in the Kingdom", ar: "صُنع في السعودية" },
  { n: "HALAL", en: "Halal certified", ar: "حلال معتمد" },
];
export const pcerts = [
  { img: "pc1", en: "Best Aquaculture Practices", ar: "أفضل ممارسات الاستزراع المائي" },
  { img: "pc2", en: "Sustainable Aquaculture Practices", ar: "ممارسات استزراع مائي مستدام" },
  { img: "pc3", en: "Sustainable Aquaculture Certificate", ar: "شهادة الاستزراع المائي المستدام" },
  { img: "pc4", en: "Sustainable Fishing Certificate", ar: "شهادة الصيد المستدام" },
];
export const clientImgs = ["cl_a1", "cl_a2", "cl_a3", "cl_a4", "cl_a5", "cl_a6", "cl_b1", "cl_b2", "cl_b3", "cl_b4", "cl_b5", "cl_b6", "cl_b7", "cl_b8", "cl_b9", "cl_b10"];
