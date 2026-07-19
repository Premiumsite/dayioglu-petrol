export type VideoItem = {
  slug: string;
  title: string;
  summary: string;
  youtubeId: string;
  image: string;
};

export const videos: VideoItem[] = [
  {
    slug: "guclu-stok-hizli-sevk",
    title: "Güçlü stok, rekabetçi fiyat, hızlı satış ve sevkiyat",
    summary: "Dayıoğlu operasyon modeli: Kartal stok, teknik dil, Anadolu yakasında hızlı teslimat.",
    youtubeId: "nHUhGonWZNw",
    image: "/images/videos/stok.jpg",
  },
  {
    slug: "maxima-motor-yaglari",
    title: "Petrol Ofisi Maxima Motor Yağları",
    summary: "Binek ve hafif ticari araçlarda Maxima hattı ve koruma yaklaşımı.",
    youtubeId: "dz7cPpyYjiY",
    image: "/images/videos/maxima.jpg",
  },
  {
    slug: "turkiyenin-ofisi",
    title: "Türkiye’nin Ofisi Petrol Ofisi",
    summary: "Petrol Ofisi kurumsal tanıtım ve madeni yağlar vizyonu.",
    youtubeId: "2yi5OgQqjZI",
    image: "/images/videos/turkiyenin-ofisi.jpg",
  },
  {
    slug: "siftahliderden",
    title: "SiftahLiderden Kampanyası",
    summary: "Petrol Ofisi kampanya ve saha iletişimi.",
    youtubeId: "RiGdDoX2lSU",
    image: "/images/videos/maxima.jpg",
  },
  {
    slug: "petrol-ofisi-tanitim",
    title: "Petrol Ofisi Tanıtım Filmi",
    summary: "Marka kimliği ve enerji altyapısı vurgulu kurumsal film.",
    youtubeId: "2yi5OgQqjZI",
    image: "/images/brands/petrol-ofisi.jpg",
  },
];
