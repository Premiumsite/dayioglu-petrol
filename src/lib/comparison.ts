export type CompareRow = {
  feature: string;
  maxima: string;
  maximus: string;
  maxigear: string;
  gravis: string;
};

/** Petrol Ofisi ana hatlarını sade ve okunaklı karşılaştırma */
export const comparisonRows: CompareRow[] = [
  {
    feature: "Ana kullanım",
    maxima: "Binek / hafif ticari motor",
    maximus: "Ağır hizmet dizel motor",
    maxigear: "Şanzıman / diferansiyel",
    gravis: "Endüstriyel hidrolik & dişli",
  },
  {
    feature: "Araç / ekipman tipi",
    maxima: "Otomobil, hafif ticari",
    maximus: "Kamyon, otobüs, iş makinesi",
    maxigear: "Manuel / otomatik aktarma",
    gravis: "Pres, makine, redüktör",
  },
  {
    feature: "Öne çıkan fayda",
    maxima: "Yakıt ekonomisi + koruma",
    maximus: "Yüksek yük altında dayanım",
    maxigear: "Sessiz ve uzun ömürlü aktarma",
    gravis: "Sistem sürekliliği",
  },
  {
    feature: "Tipik viskozite aralığı",
    maxima: "0W-20 · 5W-30 · 5W-40",
    maximus: "5W-30 · 10W-40 · 15W-40",
    maxigear: "75W-80 · 75W-90 · ATF",
    gravis: "ISO VG 32–320",
  },
  {
    feature: "Filo için uygunluk",
    maxima: "Yüksek",
    maximus: "Çok yüksek",
    maxigear: "Yüksek",
    gravis: "Tesis / üretim odaklı",
  },
  {
    feature: "Teknik destek ihtiyacı",
    maxima: "Standart seçim + OEM kontrolü",
    maximus: "Motor tipi ve yük profili analizi",
    maxigear: "Şanzıman spesifikasyonu",
    gravis: "Saha / plant audit önerilir",
  },
  {
    feature: "Stok & sevkiyat",
    maxima: "Sürekli stok",
    maximus: "Sürekli stok",
    maxigear: "Sürekli stok",
    gravis: "Talep profiline göre stok",
  },
];

export const comparisonColumns = [
  { key: "maxima" as const, title: "Maxima", subtitle: "Binek motor" },
  { key: "maximus" as const, title: "Maximus", subtitle: "Ağır ticari" },
  { key: "maxigear" as const, title: "Maxigear", subtitle: "Aktarma" },
  { key: "gravis" as const, title: "Gravis", subtitle: "Endüstriyel" },
];
