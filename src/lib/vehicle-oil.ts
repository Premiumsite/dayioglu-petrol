export type VehicleOilOption = {
  id: string;
  category: "binek" | "hafif-ticari" | "agir-ticari" | "motosiklet";
  label: string;
  viscosity: string;
  product: string;
  note: string;
  href: string;
};

export const vehicleOilOptions: VehicleOilOption[] = [
  {
    id: "binek-5w30",
    category: "binek",
    label: "Binek · modern motor (DPF / LongLife)",
    viscosity: "5W-30",
    product: "Maxima VSA / Diesel LA / GA 5W-30",
    note: "OEM kodu (VW 504/507, MB 229.51 vb.) zorunludur. Viskozite tek başına yetmez.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "binek-5w40",
    category: "binek",
    label: "Binek · yüksek performans",
    viscosity: "5W-40",
    product: "Maxima 5W-40 / Diesel 5W-40",
    note: "ACEA A3/B4 veya C3 ihtiyacına göre seçilir; üretici onayını kontrol edin.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "binek-0w20",
    category: "binek",
    label: "Binek · yakıt ekonomisi / hibrit",
    viscosity: "0W-20",
    product: "Maxima 0W-20 / Hybrid 0W-16–0W-20",
    note: "Yalnızca üreticinin 0W-20 önerdiği motorlarda kullanın.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "binek-10w40",
    category: "binek",
    label: "Binek · klasik / yüksek km",
    viscosity: "10W-40",
    product: "Maxima 10W-40 / Auto LPG 10W-40",
    note: "LPG’li araçlarda Auto LPG hattı tercih edilebilir.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "ht-5w30",
    category: "hafif-ticari",
    label: "Hafif ticari · Euro 6 / DPF",
    viscosity: "5W-30",
    product: "Maximus HD-E 5W-30 / Maxima Diesel LA",
    note: "Filo yük profili ve üretici Low SAPS gereksinimi kritiktir.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "ht-10w40",
    category: "hafif-ticari",
    label: "Hafif ticari · karışık kullanım",
    viscosity: "10W-40",
    product: "Maximus 10W-40 / LA 10W-40",
    note: "Şehir içi + kısa mesafe filolarda yağ analizi ile aralık optimize edilir.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "at-15w40",
    category: "agir-ticari",
    label: "Ağır ticari · uzun yol / şantiye",
    viscosity: "15W-40",
    product: "Maximus Turbo Diesel Extra / HD 15W-40",
    note: "API CJ-4 / ACEA E7–E9 sınıfı ve üretici onayı kontrol edilir.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "at-10w40",
    category: "agir-ticari",
    label: "Ağır ticari · sentetik uzun drenaj",
    viscosity: "10W-40",
    product: "Maximus LA / HD-E 10W-40",
    note: "Uzun yağ değişim aralığı için Low SAPS ve üretici onayı şarttır.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    id: "moto-10w40",
    category: "motosiklet",
    label: "Motosiklet 4T",
    viscosity: "10W-40",
    product: "Maximoto 10W-40",
    note: "Debriyaj uyumu için motosiklet spesifik (JASO MA/MA2) yağ kullanın.",
    href: "/urunler/petrol-ofisi/motosiklet",
  },
  {
    id: "moto-2t",
    category: "motosiklet",
    label: "Motosiklet 2T",
    viscosity: "2T",
    product: "Maximoto 2T / HZ-2T",
    note: "Karışım oranı üretici tavsiyesine göre ayarlanır.",
    href: "/urunler/petrol-ofisi/motosiklet",
  },
];

export const vehicleCategories = [
  { id: "binek" as const, label: "Binek araç" },
  { id: "hafif-ticari" as const, label: "Hafif ticari" },
  { id: "agir-ticari" as const, label: "Ağır ticari / filo" },
  { id: "motosiklet" as const, label: "Motosiklet" },
];
