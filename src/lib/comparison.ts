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

/** Eski siteden özet eşdeğer rehberi — teknik teyit gerekir */
export type EquivalentRow = {
  po: string;
  application: string;
  notes: string;
};

export const equivalentGuide: EquivalentRow[] = [
  {
    po: "Maxima 5W-30 / 5W-40",
    application: "Binek ve hafif ticari motor",
    notes: "OEM spesifikasyonuna göre seçilir; rakip eşdeğer Mobil / Shell / Castrol hatlarıyla karşılaştırma için teknik ekibe danışın.",
  },
  {
    po: "Maximus 15W-40 / 10W-40",
    application: "Ağır hizmet dizel (HDE)",
    notes: "Filo yük profili kritiktir. Muadil seçimde ACEA / API sınıfı ve üretici onayı kontrol edilir.",
  },
  {
    po: "Maxigear 75W-90 / ATF",
    application: "Şanzıman ve diferansiyel",
    notes: "Şanzıman tipi (manuel / otomatik) belirleyicidir; yanlış sınıf aktarma ömrünü kısaltır.",
  },
  {
    po: "Gravis hidrolik ISO VG 46 / 68",
    application: "Endüstriyel hidrolik",
    notes: "Sistem basıncı, sızdırmazlık ve sıcaklık aralığına göre HVI / ZF alternatifleri değerlendirilir.",
  },
  {
    po: "Texol Coolsyn / Cutsyn",
    application: "Metal işleme soğutma / kesme",
    notes: "Klüber / Fuchs / Rocol muadil arayışında malzeme ve takım ömrü birlikte okunur; saha testi önerilir.",
  },
  {
    po: "Petrofer proses / gres",
    application: "OEM proses ve yüksek sıcaklık",
    notes: "OEM onaylı hatlarda muadil değişimi risklidir; plant audit ile ilerlenir.",
  },
  {
    po: "Maxima Adaptech / sentetik",
    application: "Modern binek motor, uzun yağ değişim aralığı",
    notes: "Üretici onay kodu (VW, MB, BMW vb.) eşdeğer seçiminde zorunludur; yalnızca viskozite yetmez.",
  },
  {
    po: "Tarmond HyFlo / HyGear",
    application: "Endüstriyel hidrolik ve redüktör",
    notes: "Basınç, sızdırmazlık ve ortam sıcaklığına göre AW / HVI / EP sınıfı seçilir.",
  },
];
