export type TechSheet = {
  slug: string;
  title: string;
  brand: string;
  category: string;
  summary: string;
  href: string;
  type: "PDF" | "PPTX" | "Sayfa";
};

/** Teknik föy / katalog erişim katmanı — eski sitedeki TDS + katalog SEO’sunu korur */
export const techSheets: TechSheet[] = [
  {
    slug: "petrol-ofisi-katalog",
    title: "Petrol Ofisi Madeni Yağ Kataloğu",
    brand: "Petrol Ofisi",
    category: "Katalog",
    summary: "Maxima, Maximus, Maxigear, Gravis ve endüstriyel hatların resmi ürün kataloğu.",
    href: "/catalogs/petrol-ofisi-katalog.pptx",
    type: "PPTX",
  },
  {
    slug: "texol-genel",
    title: "Texol Genel Katalog",
    brand: "Texol",
    category: "Katalog",
    summary: "Coolsyn, Cutsyn, Corrosyn, Gearsyn, Hydosyn ve proses hatları.",
    href: "/catalogs/texol-genel-katalog.pdf",
    type: "PDF",
  },
  {
    slug: "texol-motor",
    title: "Texol Motor / Otomotiv Katalog",
    brand: "Texol",
    category: "Katalog",
    summary: "Texol otomotiv ve yüksek performans yağlayıcıları.",
    href: "/catalogs/texol-motor-katalog.pdf",
    type: "PDF",
  },
  {
    slug: "petrofer-katalog",
    title: "Petrofer Katalog",
    brand: "Petrofer",
    category: "Katalog",
    summary: "Alman OEM proses kimyası ve endüstriyel yağlayıcılar.",
    href: "/catalogs/petrofer-katalog.pdf",
    type: "PDF",
  },
  {
    slug: "tarmond-lubricants",
    title: "Tarmond Lubricants",
    brand: "Tarmond",
    category: "Katalog",
    summary: "HyFlo, HyGear, gres ve endüstriyel bakım mimarisi.",
    href: "/catalogs/tarmond-lubricants.pdf",
    type: "PDF",
  },
  {
    slug: "tarmond-endustriyel",
    title: "Tarmond Endüstriyel",
    brand: "Tarmond",
    category: "Katalog",
    summary: "Endüstriyel bakım ve proses odaklı ürün seçimi.",
    href: "/catalogs/tarmond-endustriyel.pdf",
    type: "PDF",
  },
  {
    slug: "hydro-oil-aw-46",
    title: "Hydro Oil AW 46 — Hidrolik Sistem Yağı",
    brand: "Petrol Ofisi",
    category: "Teknik föy",
    summary:
      "DIN 51524 Part II uyumlu hidrolik yağ. Tipik özellikler ve uygulama alanları için ürün sayfası / katalog.",
    href: "/urunler/petrol-ofisi/endustriyel-po",
    type: "Sayfa",
  },
  {
    slug: "maxima-egitim",
    title: "Motor Yağları Ürün Eğitimi (Binek)",
    brand: "Petrol Ofisi",
    category: "Teknik eğitim",
    summary: "Maxima serisi şartname, onay ve viskozite okuma rehberi — karşılaştırma tablosuyla birlikte kullanın.",
    href: "/karsilastirma",
    type: "Sayfa",
  },
];
