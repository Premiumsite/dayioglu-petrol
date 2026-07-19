export const company = {
  name: "Dayıoğlu Petrol",
  legal:
    "Dayıoğlu Petrol Ürünleri San. Dağ. Paz. Tic. Ltd. Şti.",
  since: 1990,
  tagline:
    "İstanbul Anadolu Yakası’nın en güçlü endüstriyel yağ distribütörü. Stok, teknik mühendis, aynı gün teslimat.",
  phone: "0 (216) 488 70 66",
  phoneAlt: "0 (216) 306 70 66",
  whatsapp: "+905339645455",
  whatsappDisplay: "0 (533) 964 54 55",
  email: "info@dayioglupetrol.com.tr",
  taglineTop:
    "Petrol Ofisi Yetkili Distribütör · Texaco Bölge Deneyimi · Texol · Petrofer · Tarmond",
  address:
    "Esentepe Mh. E5 Güney Yan Yol Lapis Han No: 25 D: 29, Kartal / İstanbul",
  warehouse:
    "Lojistik merkezi: Sanayi, Hızır Reis Cd. No: 14, Kartal / İstanbul",
  depot: "1.500 m² stok alanı",
  customers: "2.000+",
  socialNote: "LinkedIn · Instagram · Facebook · YouTube · X",
};

export const brands = [
  {
    slug: "petrol-ofisi",
    name: "Petrol Ofisi",
    role: "Ana portföy",
    scope: "Otomotiv · Ağır ticari · Endüstriyel",
    summary:
      "1990’dan bu yana Petrol Ofisi madeni yağlarını bölgesel yetkili distribütör olarak sunuyoruz. Binek araçtan filoya, sanayi tesisinden ağır ticariye kadar aynı stok disiplini ve teknik destekle çalışıyoruz. Petrol Ofisi Madeni Yağlar’ın ‘Gelişimin Can Damarı’ yaklaşımını sahada stok, tavsiye, POLA yağ analizi ve sevkiyatla taşıyoruz — Maxima, Maximus, Maxigear, Gravis ve endüstriyel hatlar tek çatıda.",
    image: "/images/brands/petrol-ofisi.jpg",
    heroImage: "/images/hero/po-varil.png",
    catalogs: [
      {
        title: "Petrol Ofisi Madeni Yağ Kataloğu",
        href: "/catalogs/petrol-ofisi-katalog.pptx",
        type: "PPTX",
      },
    ],
    categories: [
      {
        title: "Motor yağları",
        items: [
          "Maxima / Maximus serileri",
          "Binek ve hafif ticari",
          "Ağır hizmet dizel (HDE)",
        ],
      },
      {
        title: "Şanzıman ve dişli",
        items: ["Maxigear", "Otomatik ve manuel şanzıman yağları", "Diferansiyel yağları"],
      },
      {
        title: "Endüstriyel",
        items: ["Hidrolik yağlar", "Dişli ve sirkülasyon", "Gresler ve özel yağlar"],
      },
      {
        title: "Soğutma ve bakım",
        items: ["Antifriz / soğutma sıvıları", "Yüksek sıcaklık gresleri", "Özel uygulama ürünleri"],
      },
    ],
  },
  {
    slug: "texol",
    name: "Texol",
    role: "Yüksek performans · niche",
    scope: "Endüstriyel · Özel formülasyon",
    summary:
      "Texol, Türkiye’de ürünlerini sunduğumuz yüksek performanslı endüstriyel yağ grubudur. Metal işlemeden tekstile, kompresörden ısı transferine kadar sektöre özel formülasyonlarla çalışır; marjı yüksek, çözümü net ürünlerdir.",
    image: "/images/brands/texol.png",
    heroImage: "/images/hero/texol-1.jpg",
    catalogs: [
      {
        title: "Texol Genel Ürün Kataloğu",
        href: "/catalogs/texol-genel-katalog.pdf",
        type: "PDF",
      },
      {
        title: "Texol Motor Yağları Kataloğu",
        href: "/catalogs/texol-motor-katalog.pdf",
        type: "PDF",
      },
    ],
    categories: [
      {
        title: "Coolsyn™",
        items: ["Suyla karışan soğutma yağları", "Premium / Ultra / Plus serileri", "System cleaner"],
      },
      {
        title: "Cutsyn™",
        items: ["Saf kesme yağları", "Taşlama ve cam uygulamaları", "Sentetik metal işleme"],
      },
      {
        title: "Corrosyn™ · Drawsyn™ · Fibresyn™",
        items: ["Korozyon koruyucular", "Tel ve derin çekme", "Tekstil yağları"],
      },
      {
        title: "Gearsyn™ · Hydosyn™ · Turbosyn™",
        items: ["Dişli yağları", "Hidrolik yağlar", "Kompresör yağları"],
      },
      {
        title: "Özel seriler",
        items: ["Texotherm ısı transfer", "Slideway kızak", "Gres ve özel yağlayıcılar"],
      },
      {
        title: "Otomotiv hattı",
        items: ["Multisyn motor yağları", "Gearsyn şanzıman", "Multifreeze antifriz"],
      },
    ],
  },
  {
    slug: "petrofer",
    name: "Petrofer",
    role: "Alman OEM · spesifik",
    scope: "Endüstriyel proses kimyasalları",
    summary:
      "Petrofer, OEM onaylı Alman proses kimyası ve endüstriyel yağlayıcı portföyüdür. Metal kesme, ısıl işlem, korozyon koruma ve yanmaz hidrolik gibi spesifik hatlarda tesisin prosesine göre ürün seçimi yapılır.",
    image: "/images/hero/ultra-gres.png",
    heroImage: "/images/hero/ultra-gres.png",
    catalogs: [
      {
        title: "Petrofer Sanayi Yağları ve Kimyasallar",
        href: "/catalogs/petrofer-katalog.pdf",
        type: "PDF",
      },
    ],
    categories: [
      {
        title: "Endüstriyel yağlar",
        items: ["Hidrolik ve dişli", "Sirkülasyon", "Özel yağlayıcılar"],
      },
      {
        title: "Metal işleme",
        items: ["Metal kesme sıvıları", "Metal şekillendirme", "Kalıp ayırıcılar"],
      },
      {
        title: "Proses",
        items: ["Isıl işlem", "Isı transfer sıvıları", "Korozyon koruyucular"],
      },
      {
        title: "Gres ve güvenlik",
        items: ["Endüstriyel gresler", "Yanmaz hidrolik sıvılar", "Metal enjeksiyon"],
      },
    ],
  },
  {
    slug: "tarmond",
    name: "Tarmond",
    role: "Endüstriyel bakım",
    scope: "Hidrolik · Dişli · Gres · Metal işleme",
    summary:
      "Tarmond, endüstriyel bakım hattında hidrolikten greslere, dişli yağlarından metal işlemeye kadar bütünleşik bir ürün mimarisi sunar. Tesis bakımı ve sürekli üretim için tercih edilen, spesifikasyon odaklı bir gruptur.",
    image: "/images/hero/gearsyn.png",
    heroImage: "/images/hero/gearsyn.png",
    catalogs: [
      {
        title: "Tarmond Endüstriyel Ürünler Kataloğu",
        href: "/catalogs/tarmond-endustriyel.pdf",
        type: "PDF",
      },
      {
        title: "Tarmond Lubricants",
        href: "/catalogs/tarmond-lubricants.pdf",
        type: "PDF",
      },
    ],
    categories: [
      {
        title: "HyFlo — Hidrolik",
        items: ["AW · HVI · ZF", "Safe HFC / HFDU ateşe dayanıklı", "Sirkülasyon yağları"],
      },
      {
        title: "HyGear — Dişli",
        items: ["EP · EP-X · EP-XP", "Mineral ve sentetik", "Ağır hizmet redüktör"],
      },
      {
        title: "Enerji sistemleri",
        items: ["Vortex kompresör", "Türbin yağları", "GEO gaz motor"],
      },
      {
        title: "Thermo · Tarbis-K",
        items: ["Isı transfer yağları", "Kızak yağları", "Hassas tezgâh uygulamaları"],
      },
      {
        title: "Metal işleme",
        items: ["MEA soğutma", "PCF saf kesme", "RPO pas önleyiciler"],
      },
      {
        title: "Gresler",
        items: ["Lito / Litcorex / Alurex", "CaSu · Barium · Fluorex", "FGX gıda sınıfı · PUX"],
      },
    ],
  },
] as const;

export type BrandSlug = (typeof brands)[number]["slug"];

export function getBrand(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export const sectors = [
  {
    name: "Otomotiv ve filo",
    desc: "Binek, hafif ticari ve rent-a-car filoları için Maxima motor, şanzıman ve soğutma hatları. OEM uyumu ve filo maliyetini birlikte yönetiriz.",
    href: "/urunler/petrol-ofisi/motor-yaglari",
  },
  {
    name: "Ağır ticari ve nakliye",
    desc: "Uzun yol, lojistik ve şantiye koşullarında Maximus HDE, Maxigear ve hidrolik stok. Aynı gün sevkiyat Anadolu yakasında kritik avantajdır.",
    href: "/urunler/petrol-ofisi",
  },
  {
    name: "Metal işleme",
    desc: "Kesme, şekillendirme ve taşlamada Texol Coolsyn / Cutsyn ve Petrofer proses kimyası. Yüzey kalitesi ve takım ömrü odaklı seçim.",
    href: "/urunler/texol",
  },
  {
    name: "Demir-çelik ve döküm",
    desc: "Yüksek sıcaklık, ağır yük ve yangın riskinde yanmaz hidrolik, ısıl işlem ve gres çözümleri. OEM onaylı hatlar önceliklidir.",
    href: "/urunler/petrofer",
  },
  {
    name: "Çimento ve madencilik",
    desc: "Toz, darbe ve sürekli yük altında redüktör, rulman ve hidrolik. Tarmond ve Petrol Ofisi endüstriyel stokla süreklilik sağlarız.",
    href: "/urunler/tarmond",
  },
  {
    name: "Tekstil ve boya–apre",
    desc: "Dokuma, iplik ve apre hatlarında temiz, kararlı yağlama. Texol Fibresyn ve proses uyumlu seçimler.",
    href: "/urunler/texol",
  },
  {
    name: "Gıda, fırıncılık ve ilaç",
    desc: "Uygun sınıflarda gres ve yağlarla hijyenik alanlara uyumlu seçimler; teknik ekiple spesifikasyon kontrolü.",
    href: "/teklif",
  },
  {
    name: "Enerji ve rüzgâr",
    desc: "Türbin, kompresör ve rüzgâr sistemlerinde uzun servis aralığı. Analiz + doğru viskozite = daha az duruş.",
    href: "/hizmetler#laboratuvar",
  },
  {
    name: "Denizcilik",
    desc: "Filo ve liman ekipmanlarında güvenilir stok ve teknik ürün seçimi; analiz ve sevkiyat aynı süreçte.",
    href: "/hizmetler",
  },
  {
    name: "İnşaat ve kamu",
    desc: "Şantiye makineleri, vinçler ve kamu filoları için hızlı tedarik. Kartal deposundan Anadolu yakasına aynı gün çıkış.",
    href: "/hizmetler#sevkiyat",
  },
  {
    name: "Savunma ve raylı sistemler",
    desc: "Kritik uygulamalarda dişli, rulman ve özel yağlama. Dokümantasyon ve spesifikasyon disipliniyle çalışırız.",
    href: "/teklif",
  },
  {
    name: "Ağaç işleme ve ambalaj",
    desc: "Sürekli hatlarda proses uyumlu yağlayıcı ve bakım ürünleri; stok ve teknik tavsiye birlikte.",
    href: "/urunler",
  },
];

export const services = [
  {
    slug: "laboratuvar",
    title: "Laboratuvar analizi",
    image: "/images/services/lab.jpg",
    summary:
      "Kullanılmış yağ analizi ile ani duruş riskini azaltır, bakım planını veriye dayandırırız. POLA® sistemi üzerinden rapor ve trend takibi yapılabilir.",
    detail:
      "Önleyici ve kestirimci bakımın temel aracıdır; endüstriyel, filo ve denizcilik sektörlerinde vazgeçilmezdir. POLA® sayesinde ani duruşlar önlenir, yedek parça ve üretim maliyetleri düşer. Müşteriler güvenlik kodlarıyla pola.com.tr üzerinden rapor ve trendlerine ulaşabilir; talep için pola@poas.com.tr.",
    points: [
      "Ani duruşların önlenmesi",
      "Önleyici / kestirimci bakım",
      "POLA® rapor ve trend takibi",
      "Filo, endüstriyel ve denizcilik",
    ],
  },
  {
    slug: "muhendislik",
    title: "Mühendislik hizmetleri",
    image: "/images/services/muhendislik.jpg",
    summary:
      "Saha çalışması, yağlama tavsiyesi ve uyumluluk testleriyle doğru ürünü doğru noktaya öneririz. Katalog satmak değil, tesisin ihtiyacını çözmek esastır.",
    detail:
      "Uzman teknik kadromuzla plant audit, yağlama tavsiyeleri, saha testleri, karıştırılabilirlik testleri, yağlama rehberleri ve fayda raporları sunuyoruz. Amaç; doğru ürünü doğru uygulamaya bağlamak.",
    points: [
      "Plant audit / detaylı saha çalışması",
      "Yağlama rehberi ve fayda raporu",
      "Karıştırılabilirlik ve saha testleri",
      "Ücretsiz keşif talebi",
    ],
  },
  {
    slug: "diagnostik",
    title: "Diagnostik hizmetler",
    image: "/images/services/diagnostic.jpg",
    summary:
      "Yerinde ölçüm ve problem çözme: partikül, su tayini, filtrasyon ve uygulamaya özel müdahale.",
    detail:
      "Diagnostik araçlarımızla online filtrasyon, partikül sayımı, su tayini ve problem çözme çalışmaları yapılır. Kullanıcı talebine özel çözümler sahada üretilir.",
    points: [
      "Online filtrasyon",
      "Partikül sayımı ve su tayini",
      "Sahada hızlı müdahale",
      "Talebe özel çözüm",
    ],
  },
  {
    slug: "egitim",
    title: "Madeni yağ eğitimleri",
    image: "/images/services/egitim.jpg",
    summary:
      "Teknik kadroya yönelik, ihtiyaca göre kurgulanmış eğitimler. Doğru kullanım, depolama ve çevre bilinci aynı paketin parçasıdır.",
    detail:
      "Kurumsal müşterilere özel eğitim programları düzenlenir. Eğitim Tırı ile sanayi sitelerinden fabrikalara, meslek liselerinden üniversitelere kadar bilinç oluşturulur; 2001’den bu yana yurt çapında 100.000’i aşkın kişiye ulaşılmıştır.",
    points: [
      "Kurumsal ve saha eğitimleri",
      "Kullanım ve depolama standartları",
      "Atık ve çevre bilinçlendirme",
      "Eğitim Tırı / saha organizasyonu",
    ],
  },
  {
    slug: "sevkiyat",
    title: "Güvenli teslimat",
    image: "/images/services/sevkiyat.jpg",
    summary:
      "Kartal merkezli 1.500 m² stok ve liftli sevkiyat filosuyla İstanbul Anadolu yakasında aynı gün / hızlı, hasarsız teslimat.",
    detail:
      "İthal yüksek performans ürünlerinde minimum–maksimum stok disiplini uygulanır. Araç üstü hidrolik liftler ve forkliftlerle yükleme hasarı minimize edilir; sevkiyat personeli periyodik güvenli sürüş eğitimlerine katılır.",
    points: [
      "1.500 m² Kartal depo",
      "Anadolu yakasında aynı gün sevkiyat",
      "Forklift ve araç üstü lift",
      "Güvenli sürüş eğitimi",
    ],
  },
];

/** Ana sayfa logo şeridi: Petrol Ofisi · Texaco · Texol · Petrofer */
export const partnerLogos = [
  {
    name: "Petrol Ofisi",
    image: "/images/brands/petrol-ofisi.jpg",
    href: "/markalar/petrol-ofisi",
    note: "Yetkili distribütör",
  },
  {
    name: "Texaco",
    image: "/images/brands/texaco.jpg",
    href: "/kurumsal",
    note: "Bölge deneyimi",
  },
  {
    name: "Texol",
    image: "/images/brands/texol.png",
    href: "/markalar/texol",
    note: "Yüksek performans",
  },
  {
    name: "Petrofer",
    image: "/images/brands/petrofer.svg",
    href: "/markalar/petrofer",
    note: "Alman OEM",
  },
];

export const faqs = [
  {
    q: "Dayıoğlu Petrol ne satıyor — üretici misiniz?",
    a: "Üretici değiliz. Petrol Ofisi yetkili distribütörüyüz; Texol, Petrofer ve Tarmond ile endüstriyel hattı aynı çatıda stoklayan, tavsiye eden ve teslim eden tarafız. Texaco–Chevron bölge deneyimini de aynı disiplinle taşıyoruz.",
  },
  {
    q: "Aynı gün teslimat hangi bölgede geçerli?",
    a: "Kartal’daki 1.500 m² stoğumuzla öncelikle İstanbul Anadolu yakasında aynı gün / hızlı sevkiyat sağlıyoruz. Talep ve stok durumuna göre planlanır.",
  },
  {
    q: "Yağ analizi (POLA) nasıl çalışır?",
    a: "Kullanılmış yağ analizi ile ani duruş riski azaltılır. POLA® raporlarına pola.com.tr üzerinden güvenlik kodunuzla ulaşabilirsiniz. Talepler için teknik ekibimiz yönlendirir.",
  },
  {
    q: "Hangi marka benim tesisime uygun?",
    a: "Ana hat Petrol Ofisi (otomotiv / filo / endüstriyel). Niche metal işleme ve proses için Texol veya Petrofer; endüstriyel bakım mimarisi için Tarmond. Ücretsiz keşif / teklif formundan yazın, netleştirelim.",
  },
  {
    q: "Ücretsiz keşif ne demek?",
    a: "Ürün seçimi, eşdeğer yağ, stok veya saha ihtiyacını netleştirmek için teknik görüşme. Zorunlu satış değil; doğru hattı önermek için yapılır. Teklif formundan talep edebilirsiniz.",
  },
  {
    q: "Karşılaştırma tablosu ne işe yarar?",
    a: "Petrol Ofisi Maxima / Maximus / Maxigear / Gravis hatlarını yan yana okumanızı sağlar. Rakip eşdeğer ve Texol muadil seçimleri için teknik ekibe danışın — saha şartına göre öneri çıkarırız.",
  },
];

export const nav = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünler" },
  {
    href: "/markalar/petrol-ofisi",
    label: "Markalar",
    children: brands.map((b) => ({ href: `/markalar/${b.slug}`, label: b.name })),
  },
  { href: "/karsilastirma", label: "Karşılaştırma" },
  { href: "/arac-yag-sorgulama", label: "Yağ Sorgulama" },
  { href: "/sektorler", label: "Sektörler" },
  { href: "/hizmetler", label: "Hizmetler" },
  { href: "/kataloglar", label: "Kataloglar" },
  { href: "/haberler", label: "Haberler" },
  { href: "/kurumsal", label: "Kurumsal" },
  { href: "/iletisim", label: "İletişim" },
];
