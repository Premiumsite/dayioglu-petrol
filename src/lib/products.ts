export type Product = {
  slug: string;
  name: string;
  brand: "petrol-ofisi" | "texol" | "petrofer" | "tarmond";
  category: string;
  categorySlug: string;
  summary: string;
  specs?: string[];
  grades?: string[];
  applications?: string[];
};

export type ProductCategory = {
  slug: string;
  brand: Product["brand"];
  title: string;
  description: string;
  products: Product[];
};

const po = (
  category: string,
  categorySlug: string,
  items: Omit<Product, "brand" | "category" | "categorySlug">[],
): Product[] =>
  items.map((p) => ({
    ...p,
    brand: "petrol-ofisi",
    category,
    categorySlug,
  }));

const tx = (
  category: string,
  categorySlug: string,
  items: Omit<Product, "brand" | "category" | "categorySlug">[],
): Product[] =>
  items.map((p) => ({
    ...p,
    brand: "texol",
    category,
    categorySlug,
  }));

const pf = (
  category: string,
  categorySlug: string,
  items: Omit<Product, "brand" | "category" | "categorySlug">[],
): Product[] =>
  items.map((p) => ({
    ...p,
    brand: "petrofer",
    category,
    categorySlug,
  }));

const tm = (
  category: string,
  categorySlug: string,
  items: Omit<Product, "brand" | "category" | "categorySlug">[],
): Product[] =>
  items.map((p) => ({
    ...p,
    brand: "tarmond",
    category,
    categorySlug,
  }));

export const productCategories: ProductCategory[] = [
  {
    slug: "motor-yaglari",
    brand: "petrol-ofisi",
    title: "Motor yağları",
    description: "Binek, hafif ticari ve ağır hizmet için Maxima / Maximus hatları.",
    products: po("Motor yağları", "motor-yaglari", [
      {
        slug: "maxima-serisi",
        name: "Maxima serisi",
        summary: "Binek araç motor yağları; hibrit, dizel LA ve LPG hatları dahil.",
        grades: [
          "0W-16 Hybrid",
          "0W-20",
          "0W-30",
          "5W-20",
          "5W-30",
          "5W-40",
          "10W-30",
          "10W-40",
          "10W-40 Plus",
          "15W-40",
          "20W-50",
          "Diesel LA 5W-30",
          "Diesel 5W-40",
          "Auto LPG 5W-30",
        ],
        applications: ["Binek", "Hafif ticari", "Hibrit", "LPG"],
      },
      {
        slug: "maxima-oem",
        name: "Maxima OEM hatları",
        summary: "CX, PRO, VSA, FM, RN, M, K ve XT spesifikasyonlu Maxima ürünleri.",
        grades: [
          "CX 0W-20 / 0W-30 / 5W-30 Plus",
          "PRO 5W-30 / 5W-40",
          "VSA 0W-20 / 5W-30",
          "RN 5W-30",
          "XT 5W-30 / 10W-40",
        ],
        applications: ["Servis", "Filo", "OEM uyumu"],
      },
      {
        slug: "maximus-serisi",
        name: "Maximus ağır ticari",
        summary: "Kamyon, otobüs ve iş makineleri için ağır hizmet dizel motor yağları.",
        grades: [
          "HD-E 5W-30",
          "LA 5W-30 / 10W-40",
          "HD 10W-30 / 10W-40 / 15W-40",
          "HD-E 10W-40",
          "XT 10W-40",
          "Turbo Diesel Extra 15W-40",
          "Super Diesel 20W-50",
        ],
        applications: ["Kamyon", "Otobüs", "İş makinesi", "Filo"],
      },
      {
        slug: "maxitrak-supertarj",
        name: "Maxitrak & Süperşarj",
        summary: "Traktör ve klasik ağır hizmet hatları.",
        grades: [
          "Maxitrak 15W-40 / 20W-50",
          "Süperşarj 10W–50",
          "Spesiyal 10W–40",
          "Turboşarj Extra 40",
        ],
        applications: ["Tarım", "Ağır hizmet"],
      },
    ]),
  },
  {
    slug: "motosiklet",
    brand: "petrol-ofisi",
    title: "Motosiklet yağları",
    description: "Maximoto 4T ve 2T motosiklet yağları.",
    products: po("Motosiklet yağları", "motosiklet", [
      {
        slug: "maximoto",
        name: "Maximoto",
        summary: "Scooter ve motosiklet motorları için Maximoto hattı.",
        grades: ["10W-40", "10W-40 Scooter", "15W-50", "20W-50", "2T"],
        applications: ["Motosiklet", "Scooter"],
      },
    ]),
  },
  {
    slug: "sanziman-disli",
    brand: "petrol-ofisi",
    title: "Şanzıman ve dişli",
    description: "ATF, Maxigear ve transmisyon yağları.",
    products: po("Şanzıman ve dişli", "sanziman-disli", [
      {
        slug: "atf-serisi",
        name: "ATF serisi",
        summary: "Otomatik şanzıman ve özel aktarma sıvıları.",
        grades: ["ATF 3", "ATF II", "ATF DX-3", "ATF CVT", "ATF DCT"],
        applications: ["Otomatik şanzıman", "CVT", "DCT"],
      },
      {
        slug: "maxigear-ep",
        name: "Maxigear EP / EP-X",
        summary: "Manuel şanzıman ve diferansiyel için EP katkılı yağlar.",
        grades: [
          "75W-80",
          "75W-85",
          "75W-90",
          "80W-90",
          "85W-90 LS",
          "85W-140",
          "90",
          "140",
        ],
        specs: ["API GL-4", "API GL-5"],
      },
      {
        slug: "maxigear-s-tech",
        name: "Maxigear S & Tech",
        summary: "Sessiz çalışma ve teknik spesifikasyon odaklı şanzıman yağları.",
        grades: ["S 75W-80", "Tech EP 80W", "Tech EP-X 80W-90 / 90"],
      },
      {
        slug: "maxitrak-transmisyon",
        name: "Maxitrak transmisyon",
        summary: "Traktör ve iş makineleri transmisyon yağları.",
        grades: ["TMS Oil 500 10W-30", "Transmisyon 300", "Torque Fluid 32"],
      },
    ]),
  },
  {
    slug: "endustriyel-po",
    brand: "petrol-ofisi",
    title: "Endüstriyel yağlar",
    description: "Hidrolik, dişli, metal işleme, ısı transfer ve özel endüstriyel hatlar.",
    products: po("Endüstriyel yağlar", "endustriyel-po", [
      {
        slug: "hydro-oil",
        name: "Hydro Oil / Hydro Tech",
        summary: "Endüstriyel hidrolik sistem yağları.",
        grades: ["HD 32", "HVI 46", "ISO VG 32–68"],
        specs: ["DIN 51524"],
      },
      {
        slug: "gravis-serisi",
        name: "Gravis dişli",
        summary: "Kapalı dişli sistemleri için Gravis M / MP / SP / PG hatları.",
        grades: ["M 68–1500", "MP 150–460", "SP 100–680", "PG 220"],
      },
      {
        slug: "procut-cleancut",
        name: "Procut & Cleancut",
        summary: "Metal kesme ve işleme sıvıları.",
        grades: ["Procut A / LD / HD", "Cleancut 100 / 200 / 300", "Bor Yağı"],
      },
      {
        slug: "isi-transfer-po",
        name: "Isı transfer & ısıl işlem",
        summary: "Isı transfer ve ısıl işlem yağları.",
        grades: ["Heat Transfer Oil 32", "Isıl İşlem Yağı"],
      },
      {
        slug: "kizak-mortech",
        name: "Kızak & hadde yatak",
        summary: "Tezgâh kızak ve hadde yatak sistem yağları.",
        grades: ["Kızak D 68", "Kızak G 220", "Mortech 100–460"],
      },
      {
        slug: "kompresor-turbin-po",
        name: "Kompresör & türbin",
        summary: "Kompresör ve türbin sirkülasyon yağları.",
        grades: ["Compressor Oil XT 32", "Turbine Oil TX 46"],
      },
    ]),
  },
  {
    slug: "gres-po",
    brand: "petrol-ofisi",
    title: "Gresler",
    description: "Süper Gres, Ultra Gres, Carius ve yüksek sıcaklık gresleri.",
    products: po("Gresler", "gres-po", [
      {
        slug: "super-gres",
        name: "Süper Gres",
        summary: "Genel amaçlı ve EP gres hatları.",
        grades: ["2 / 3", "EP 00 / 0 / 1 / 2 / 3", "MP-2", "Molibdenli 2"],
      },
      {
        slug: "ultra-gres",
        name: "Ultra Gres & Hi-Thermo",
        summary: "Yüksek sıcaklık ve ağır koşullar için gresler.",
        grades: ["Ultra CS 2 / 146", "Ultra-Tech CSI 146", "Hi-Thermo 850"],
      },
      {
        slug: "carius-mega",
        name: "Carius & Mega Gres",
        summary: "Endüstriyel EP ve WR gres uygulamaları.",
        grades: ["Carius EP 146 / 220 / 320", "Mega Gres WR 2", "Kap Gres 2 / 3"],
      },
    ]),
  },
  {
    slug: "sogutma-po",
    brand: "petrol-ofisi",
    title: "Antifriz ve özel ürünler",
    description: "Antifriz, fren hidroliği, AdBlue ve bakım ürünleri.",
    products: po("Antifriz ve özel ürünler", "sogutma-po", [
      {
        slug: "antifriz-hat",
        name: "Antifriz / soğutma",
        summary: "Organik ve klasik antifriz hatları.",
        grades: [
          "Extended Life Coolant",
          "Ready -40°C",
          "Süper Antifriz",
          "Hazır Antifriz -40°C",
        ],
      },
      {
        slug: "fren-adblue",
        name: "Fren yağı & AdBlue",
        summary: "DOT 3/4 fren hidroliği ve AdBlue.",
        grades: ["DOT 3", "DOT 4", "AdBlue"],
      },
      {
        slug: "bakim-katki",
        name: "Bakım ürünleri",
        summary: "Cam suyu ve motor bakım katkıları.",
        grades: ["Cam Suyu Antifrizi -18°C", "Yazlık Cam Suyu", "Oil Economizer"],
      },
    ]),
  },
  {
    slug: "deniz-po",
    brand: "petrol-ofisi",
    title: "Deniz yağları",
    description: "Deniz dizel ve marine sistem yağları.",
    products: po("Deniz yağları", "deniz-po", [
      {
        slug: "deniz-dizel",
        name: "Deniz Dizel & Marine",
        summary: "Denizcilik motor ve sistem yağları.",
        grades: [
          "Deniz Dizel 1000–4000 SAE 30/40",
          "Marine System Oil SAE 30/40",
          "Maximarine CYL 25/40/70/100",
        ],
        applications: ["Denizcilik", "Filo"],
      },
    ]),
  },
  {
    slug: "coolsyn",
    brand: "texol",
    title: "Coolsyn™ soğutma yağları",
    description: "Suyla karışan metal işleme ve soğutma emülsiyonları.",
    products: tx("Coolsyn™ soğutma yağları", "coolsyn", [
      {
        slug: "coolsyn-gly-r15",
        name: "Coolsyn™ GLY R-15",
        summary: "Poliglikol ester ve EP katıklı sentetik emülsiyon.",
        applications: ["Kesme", "Metal işleme"],
      },
      {
        slug: "coolsyn-brg",
        name: "Coolsyn™ BRG",
        summary: "Geniş kullanım alanına sahip ekonomik metal işleme sıvısı.",
      },
      {
        slug: "coolsyn-extra",
        name: "Coolsyn™ EXTRA",
        summary: "Sert ve alaşımlı metaller için EP katkılı soğutma yağı.",
      },
      {
        slug: "coolsyn-plus",
        name: "Coolsyn™ PLUS",
        summary: "Soğutmanın öncelikli olduğu uygulamalar için çok amaçlı formül.",
      },
      {
        slug: "coolsyn-ultra",
        name: "Coolsyn™ ULTRA",
        summary: "Sert su ve bakır/pirinç/bronz işleme problemlerine özel çözüm.",
      },
      {
        slug: "coolsyn-premium",
        name: "Coolsyn™ PREMIUM",
        summary: "Mikro emülsiyon teknolojisiyle her metalde üstün yüzey kalitesi.",
      },
      {
        slug: "coolsyn-cleaner",
        name: "Coolsyn™ System Cleaner",
        summary: "Emülsiyon sistemlerinde bakteri ve mantar kontrolü.",
      },
    ]),
  },
  {
    slug: "cutsyn",
    brand: "texol",
    title: "Cutsyn™ kesme yağları",
    description: "Saf kesme, taşlama ve özel metal işleme yağları.",
    products: tx("Cutsyn™ kesme yağları", "cutsyn", [
      { slug: "cutsyn-rc", name: "Cutsyn™ RC", summary: "Yüksek basınçta maksimum kesme verimi." },
      { slug: "cutsyn-rcs", name: "Cutsyn™ RCS", summary: "Ester bazlı, klor içermeyen sentetik kesme yağı." },
      { slug: "cutsyn-rce", name: "Cutsyn™ RCE", summary: "Uzun koşu ve yüksek ilerleme hızları için emülsiyon." },
      { slug: "cutsyn-tfas", name: "Cutsyn™ TFAS", summary: "Paslanmaz, titanyum ve zor metaller için özel kesme." },
      { slug: "cutsyn-drill", name: "Cutsyn™ DRILL AW", summary: "Havalı darbeli alet yağlama ihtiyaçları." },
      { slug: "cutsyn-glass-aw", name: "Cutsyn™ Glass AW", summary: "Cam kesim uygulamalarında ultra düşük viskozite." },
      { slug: "cutsyn-huxol", name: "Cutsyn™ HUXOL AW", summary: "Taşlama operasyonlarında şeffaf yüzey kalitesi." },
      { slug: "cutsyn-glass-sl", name: "Cutsyn™ Glass SL", summary: "Kepçe ve huni sistemleri için sentetik yağlayıcı." },
    ]),
  },
  {
    slug: "corrosyn",
    brand: "texol",
    title: "Corrosyn™ korozyon koruyucular",
    description: "Pas önleyici filmler, gresler ve suyla karışan koruyucular.",
    products: tx("Corrosyn™ korozyon koruyucular", "corrosyn", [
      { slug: "corrosyn-sw", name: "Corrosyn™ SW", summary: "Parmak izi korozyonuna karşı mineral film koruma." },
      { slug: "corrosyn-premium", name: "Corrosyn™ Premium", summary: "Uzun süreli yüzey koruma." },
      { slug: "corrosyn-wp", name: "Corrosyn™ WP Extra", summary: "Ağır koşullarda ekstra pas önleme." },
      { slug: "corrosyn-ws", name: "Corrosyn™ WS", summary: "Suyla karışabilen korozyon önleyici konsantre." },
      { slug: "corrosyn-ol", name: "Corrosyn™ OL Plus", summary: "Paketleme ve deniz sevkiyatı için uzun koruma." },
      { slug: "corrosyn-ep", name: "Corrosyn™ EP Grease", summary: "Deniz aşırı sevkiyatlarda makine elemanı gresi." },
    ]),
  },
  {
    slug: "texol-power",
    brand: "texol",
    title: "Dişli · Hidrolik · Kompresör",
    description: "Gearsyn, Hydosyn, Turbosyn ve ısı transfer hatları.",
    products: tx("Dişli · Hidrolik · Kompresör", "texol-power", [
      { slug: "gearsyn", name: "Gearsyn™", summary: "Endüstriyel dişli kutuları için yüksek film dayanımı.", grades: ["ISO VG 150-460"] },
      { slug: "hydosyn", name: "Hydosyn™", summary: "Hidrolik sistemlerde oksidasyon ve köpük kontrolü.", grades: ["ISO VG 32-68"] },
      { slug: "turbosyn", name: "Turbosyn™", summary: "Kompresör yağlarında uzun servis aralığı." },
      { slug: "texotherm", name: "Texotherm™", summary: "Isı transfer sistemleri için termal kararlılık." },
      { slug: "slideway", name: "Slideway", summary: "Tezgâh kızak yağları; yapışma-kayma kontrolü." },
      { slug: "grease-texol", name: "Texol Grease WRF 2", summary: "Endüstriyel gres uygulamaları." },
    ]),
  },
  {
    slug: "texol-auto",
    brand: "texol",
    title: "Texol otomotiv",
    description: "Multisyn motor, Gearsyn şanzıman ve Multifreeze antifriz.",
    products: tx("Texol otomotiv", "texol-auto", [
      { slug: "multisyn", name: "Multisyn™", summary: "Benzinli ve dizel motorlarda üstün koruma." },
      { slug: "gearsyn-auto", name: "Gearsyn™ Şanzıman", summary: "Manuel şanzımanlarda GL-4 / GL-5 uyumu." },
      { slug: "multifreeze", name: "Multifreeze™", summary: "Soğutma sisteminde uzun süreli korozyon koruması." },
    ]),
  },
  {
    slug: "petrofer-endustriyel",
    brand: "petrofer",
    title: "Endüstriyel yağlar",
    description: "OEM onaylı Alman proses yağlayıcıları.",
    products: pf("Endüstriyel yağlar", "petrofer-endustriyel", [
      { slug: "pf-hidrolik", name: "Petrofer Hidrolik", summary: "Yüksek basınçlı hidrolik sistemler." },
      { slug: "pf-disli", name: "Petrofer Dişli", summary: "Kapalı dişli ve redüktör uygulamaları." },
      { slug: "pf-sirkulasyon", name: "Sirkülasyon yağları", summary: "Sürekli çalışan sistemlerde kararlı yağlama." },
    ]),
  },
  {
    slug: "petrofer-metal",
    brand: "petrofer",
    title: "Metal işleme",
    description: "Kesme, şekillendirme ve kalıp ayırıcılar.",
    products: pf("Metal işleme", "petrofer-metal", [
      { slug: "pf-kesme", name: "Metal kesme sıvıları", summary: "Hassas yüzey ve takım ömrü odaklı formüller." },
      { slug: "pf-sekil", name: "Metal şekillendirme", summary: "Derin çekme ve şekillendirme prosesleri." },
      { slug: "pf-kalip", name: "Kalıp ayırıcılar", summary: "Sürekli döküm ve kalıp uygulamaları." },
      { slug: "pf-enjeksiyon", name: "Metal enjeksiyon", summary: "Enjeksiyon hatlarında proses uyumlu yağlayıcılar." },
    ]),
  },
  {
    slug: "petrofer-proses",
    brand: "petrofer",
    title: "Proses ve güvenlik",
    description: "Isıl işlem, ısı transfer, korozyon ve yanmaz hidrolik.",
    products: pf("Proses ve güvenlik", "petrofer-proses", [
      { slug: "pf-isil", name: "Isıl işlem", summary: "Isıl işlem banyoları ve proses sıvıları." },
      { slug: "pf-isi", name: "Isı transfer sıvıları", summary: "Yüksek sıcaklıkta kararlı ısı taşınımı." },
      { slug: "pf-korozyon", name: "Korozyon koruyucular", summary: "Parça ve hat koruması." },
      { slug: "pf-yanmaz", name: "Yanmaz hidrolik", summary: "Yangın riski olan tesislerde güvenli hidrolik." },
      { slug: "pf-gres", name: "Endüstriyel gresler", summary: "OEM spesifikasyonlu gres portföyü." },
    ]),
  },
  {
    slug: "hyflo",
    brand: "tarmond",
    title: "HyFlo hidrolik",
    description: "AW, HVI, ZF ve ateşe dayanıklı hidrolik hatları.",
    products: tm("HyFlo hidrolik", "hyflo", [
      { slug: "hyflo-aw", name: "HyFlo AW", summary: "Aşınma önleyici premium hidrolik yağlar.", specs: ["DIN 51524 HLP", "ISO 11158 HM"] },
      { slug: "hyflo-hvi", name: "HyFlo HVI", summary: "Geniş sıcaklık aralığında kararlı performans.", specs: ["DIN 51524 HVLP"] },
      { slug: "hyflo-zf", name: "HyFlo ZF", summary: "Çinkosuz düşük küllü hidrolik yağlar." },
      { slug: "hyflo-safe-hfc", name: "HyFlo Safe HFC 46", summary: "Su-glikol bazlı ateşe dayanıklı hidrolik.", specs: ["ISO 12922 HFC"] },
      { slug: "hyflo-safe-hfdu", name: "HyFlo Safe HFDU 46", summary: "Sentetik ester ateşe dayanıklı hidrolik.", specs: ["ISO 6743-4 HFDU"] },
    ]),
  },
  {
    slug: "hygear",
    brand: "tarmond",
    title: "HyGear dişli",
    description: "Mineral ve sentetik endüstriyel dişli yağları.",
    products: tm("HyGear dişli", "hygear", [
      { slug: "hygear-ep", name: "HyGear EP", summary: "Ağır yük ve darbe koşullarında EP koruma." },
      { slug: "hygear-epx", name: "HyGear EP-X", summary: "Sentetik endüstriyel dişli yağı." },
      { slug: "hygear-epxp", name: "HyGear EP-XP", summary: "PAO teknolojili tam sentetik dişli yağı." },
    ]),
  },
  {
    slug: "tarmond-energy",
    brand: "tarmond",
    title: "Enerji ve ısı",
    description: "Kompresör, türbin, ısı transfer ve kızak yağları.",
    products: tm("Enerji ve ısı", "tarmond-energy", [
      { slug: "vortex", name: "Vortex kompresör", summary: "Kompresör sistemlerinde uzun ömür." },
      { slug: "turbin", name: "Türbin yağları", summary: "Türbin ve enerji sistemleri." },
      { slug: "geo", name: "GEO gaz motor", summary: "Gaz motor uygulamaları." },
      { slug: "thermo", name: "Thermo ısı transfer", summary: "315°C’ye kadar kapalı devre ısı transferi.", specs: ["ISO 6743-12 Q"] },
      { slug: "tarbis-k", name: "Tarbis-K kızak", summary: "Hassas tezgâh kızak yağları." },
    ]),
  },
  {
    slug: "tarmond-metal-gres",
    brand: "tarmond",
    title: "Metal işleme ve gresler",
    description: "Soğutma, kesme, pas önleyici ve geniş gres ailesi.",
    products: tm("Metal işleme ve gresler", "tarmond-metal-gres", [
      { slug: "mea", name: "MEA soğutma", summary: "Metal işleme soğutma sıvıları." },
      { slug: "pcf", name: "PCF saf kesme", summary: "Saf kesme yağları." },
      { slug: "rpo", name: "RPO pas önleyici", summary: "Korozyon koruyucu hat." },
      { slug: "lito", name: "Lito gres", summary: "Lityum gresleri." },
      { slug: "litcorex", name: "Litcorex", summary: "Lityum-kalsiyum kompleks gres." },
      { slug: "alurex", name: "Alurex", summary: "Alüminyum kompleks gres." },
      { slug: "casu", name: "CaSu", summary: "Kalsiyum sülfonat gresleri." },
      { slug: "fgx", name: "FGX", summary: "Gıda sınıfı gresler." },
      { slug: "pux", name: "PUX", summary: "Poliüre gresleri." },
    ]),
  },
];

export const allProducts: Product[] = productCategories.flatMap((c) => c.products);

export function getCategoriesByBrand(brand: Product["brand"]) {
  return productCategories.filter((c) => c.brand === brand);
}

export function getCategory(brand: string, categorySlug: string) {
  return productCategories.find((c) => c.brand === brand && c.slug === categorySlug);
}

export function getProduct(brand: string, productSlug: string) {
  return allProducts.find((p) => p.brand === brand && p.slug === productSlug);
}

export function brandLabel(brand: Product["brand"]) {
  const map = {
    "petrol-ofisi": "Petrol Ofisi",
    texol: "Texol",
    petrofer: "Petrofer",
    tarmond: "Tarmond",
  } as const;
  return map[brand];
}
