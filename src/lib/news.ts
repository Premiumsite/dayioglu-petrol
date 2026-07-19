export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  body: string[];
  image: string;
  /** contain = logo/grafik; cover = fotoğraf */
  imageFit?: "cover" | "contain";
  imageAlt: string;
  tags: string[];
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "petrol-ofisinden-afet-bolgesine-100-milyon-tllik-destek",
    title: "Petrol Ofisi’nden Afet Bölgesi’ne 100 Milyon TL’lik Destek",
    date: "2023-02-20",
    summary:
      "Petrol Ofisi, afet bölgesindeki arama kurtarma ve enkaz kaldırma çalışmalarının kesintisiz sürmesi için 100 milyon TL’lik kaynak ayırdığını duyurdu.",
    body: [
      "Türkiye’nin enerji altyapı grubu Petrol Ofisi, afet bölgesindeki arama kurtarma ve enkaz kaldırma çalışmalarının kesintisiz sürdürülebilmesi adına 100 milyon TL’lik kaynak ayırdığını duyurdu.",
      "Açıklamada; AFAD’a sunulmak üzere 100 milyon TL’lik yaklaşık 5 milyon litre akaryakıt ikmalinin, 10 ildeki istasyon otomasyonu üzerinden kademeli ve bilabedel gerçekleştirileceği belirtildi.",
      "Petrol Ofisi Grubu, bu desteğin yanı sıra yardım uçaklarının kesintisiz devamı için altyapısını seferber etti; Mersin Limanı’nda gemiler ve Adana–Gaziantep hava ikmal merkezleriyle 24 saat operasyon yürüttü.",
      "Dayıoğlu Petrol olarak Petrol Ofisi iş ortaklığımız çerçevesinde, zor dönemlerde bile bölge sanayisine ve filolara stok sürekliliğiyle hizmet etmeyi görev biliyoruz.",
    ],
    image: "/images/news/petrol-ofisinden-afet-bolgesine-100-milyon-tllik-destek.png",
    imageFit: "contain",
    imageAlt: "Geçmiş olsun Türkiye — Petrol Ofisi afet bölgesi destek duyurusu",
    tags: ["Petrol Ofisi", "Kurumsal"],
  },
  {
    slug: "petrol-ofisi-madeni-yaglar-istanbul-trakya-bolgesi-kick-off-organizasyonu",
    title: "Petrol Ofisi Madeni Yağlar İstanbul – Trakya Bölgesi Kick Off Organizasyonu",
    date: "2022-11-15",
    summary:
      "Petrol Ofisi Madeni Yağlar ekibi ve bölge iş ortakları yeni dönem hedefleri için bir araya geldi.",
    body: [
      "İstanbul–Trakya bölgesi Kick Off organizasyonunda yeni dönem satış, stok ve teknik hizmet hedefleri paylaşıldı.",
      "Dayıoğlu Petrol, Petrol Ofisi yetkili distribütörü olarak bölge sanayisine stok, teknik mühendis desteği ve hızlı sevkiyat ile katkı vermeyi sürdürüyor.",
      "Toplantıda filo, endüstriyel ve otomotiv hatlarında müşteri odaklı büyüme planları ele alındı; saha ekipleriyle ortak aksiyon takvimi netleştirildi.",
    ],
    image:
      "/images/news/petrol-ofisi-madeni-yaglar-istanbul-trakya-bolgesi-kick-off-organizasyonu.jpeg",
    imageFit: "cover",
    imageAlt: "Petrol Ofisi Madeni Yağlar İstanbul Trakya Kick Off organizasyonu",
    tags: ["Petrol Ofisi", "Etkinlik"],
  },
  {
    slug: "texaco-dayanakli-performansimizla-tam-gaz-devam",
    title: "Texaco: Dayanıklı Performansımızla Tam Gaz Devam!",
    date: "2022-09-10",
    summary:
      "Distribütör strateji toplantısında Texaco hattı ve saha performansı hedefleri netleştirildi.",
    body: [
      "Texaco strateji toplantısında bölge distribütörleri ile dönem sonu ve sonrası hedefler konuşuldu.",
      "Dayıoğlu Petrol’ün Texaco–Chevron bölge deneyimi, bugün Petrol Ofisi yetkili dağıtım ve Texol–Petrofer–Tarmond portföyüyle aynı disiplin altında devam ediyor.",
      "Dayanıklı performans vurgusu; doğru ürün seçimi, stok sürekliliği ve saha desteği ile müşteri tesislerinde karşılık buluyor.",
    ],
    image: "/images/news/texaco-dayanakli-performansimizla-tam-gaz-devam.jpeg",
    imageFit: "cover",
    imageAlt: "Texaco distribütör strateji toplantısı",
    tags: ["Texaco", "Strateji"],
  },
  {
    slug: "bu-gurur-hepimizin",
    title: "Bu Gurur Hepimizin",
    date: "2020-01-20",
    summary:
      "2019 pazar liderliğinde emeği geçen müşterilerimize, ekibimize ve iş ortaklarımıza teşekkürler.",
    body: [
      "2019 pazar liderliğinde emeği geçen tüm müşterilerimize ve dostlarımıza teşekkürlerimizi sunarız.",
      "Bu başarı; stok gücü, teknik dil ve sahada hesap veren ekip kültürünün sonucudur.",
      "Aynı disiplinle 2.000+ sanayi ilişkisine hizmet etmeye devam ediyoruz.",
    ],
    image: "/images/news/bu-gurur-hepimizin.jpg",
    imageFit: "contain",
    imageAlt: "Petrol Ofisi 2019 pazar liderliği ödülü — Dayıoğlu Petrol",
    tags: ["Pazar Liderliği"],
  },
  {
    slug: "pazar-lideri-petrolofisi",
    title: "Tartışmasız Lideriz, En Değerli Hazinemiz İşimiz",
    date: "2019-12-05",
    summary:
      "Petrol Ofisi’nin Türkiye madeni yağlar ve kimyasallar pazarındaki liderlik yolculuğu ve Dayıoğlu’nun saha katkısı.",
    body: [
      "Petrol Ofisi, Türkiye madeni yağlar ve kimyasallar pazarında uzun yıllardır güçlü bir liderlik performansı ortaya koymaktadır.",
      "Dayıoğlu Petrol, İstanbul Anadolu yakasında bu liderliğin saha ayağını; yetkili dağıtım, stok ve teknik destekle taşır.",
      "En değerli hazinemiz işimizdir: doğru yağ, doğru uygulama, doğru sevkiyat.",
    ],
    image: "/images/news/pazar-lideri-petrolofisi.jpg",
    imageFit: "cover",
    imageAlt: "Petrol Ofisi pazar liderliği — en değerli hazine işimiz",
    tags: ["Petrol Ofisi", "Pazar"],
  },
  {
    slug: "altin-satis-ekibi",
    title: "Birlikte En İyiyiz.. Zirvedeyiz..!",
    date: "2019-06-18",
    summary:
      "Petrol Ofisi Madeni Yağlar Altın Distribütör yarışmasında Dayıoğlu Petrol Altın Satış Ekibi ödülü.",
    body: [
      "Petrol Ofisi Madeni Yağlar Distribütör Satışlar Müdürlüğü tarafından düzenlenen Altın Distribütör yarışmasında Dayıoğlu Petrol Altın Satış Ekibi ödüle layık görüldü.",
      "Bu sonuç; satış, teknik ve lojistik ekiplerinin aynı hedefe kilitlenmesiyle mümkündür.",
      "Zirvedeki yerimizi stok kalitesi, hızlı sevkiyat ve müşteri memnuniyetiyle koruyoruz.",
    ],
    image: "/images/news/altin-satis-ekibi.jpg",
    imageFit: "contain",
    imageAlt: "Dayıoğlu Petrol Altın Satış Ekibi — Petrol Ofisi Altın Distribütör ödülü",
    tags: ["Satış", "Ekip"],
  },
  {
    slug: "klueber-summit-grease",
    title: "Klüber Summit Yağlayıcı ve Greslerinde Rekabetçi Fiyatlar",
    date: "2018-11-12",
    summary:
      "Yüksek performans endüstriyel yağlayıcı ve gres uygulamalarında Texol muadil çözümleri ve rekabetçi tedarik.",
    body: [
      "Klüber Summit sınıfı uygulamalarda yüksek performans ihtiyacı olan tesisler için Texol Chemical muadil tablolarımız yönlendirici bir rehberdir.",
      "Metal işleme, tekstil, dişli ve gres uygulamalarında doğru muadil seçimi plant audit ile netleştirilir.",
      "Rekabetçi fiyat, Kartal stok ve teknik doğrulama aynı paketin parçasıdır — ücretsiz keşif talep edebilirsiniz.",
    ],
    image: "/images/news/klueber-summit-grease.jpeg",
    imageFit: "contain",
    imageAlt: "Klüber Lubrication yağlayıcı ve gres — Texol muadil çözümleri",
    tags: ["Texol", "Endüstriyel"],
  },
  {
    slug: "ates-olcer",
    title: "Sizi ve Sağlığınızı Önemsiyoruz..",
    date: "2020-04-05",
    summary:
      "Pandemi döneminde maske, mesafe ve hijyen kurallarıyla saha ve ofis operasyonlarında sağlık önceliği.",
    body: [
      "Olağanüstü pandemi şartlarında ekibimizin ve müşterilerimizin sağlığı önceliğimiz oldu.",
      "Sevkiyat ve saha ziyaretlerinde hijyen protokollerini uygulayarak tedarik sürekliliğini koruduk.",
      "Bugün de güvenli teslimat standartlarımız aynı hassasiyetle sürüyor.",
    ],
    image: "/images/news/ates-olcer.jpg",
    imageFit: "cover",
    imageAlt: "Dayıoğlu Petrol sağlık ve hijyen önlemleri",
    tags: ["Kurumsal"],
  },
  {
    slug: "satis-ekibi-araclari",
    title: "Satış Ekibi Araçlarımız Yeni Yüzüyle Sahalarda",
    date: "2019-03-22",
    summary:
      "Petrol Ofisi kurumsal kimlik çalışmaları kapsamında satış ekibi araçları yenilendi.",
    body: [
      "Satış ekibi araçlarımız Petrol Ofisi kurumsal kimliğiyle sahada görünür hale geldi.",
      "Saha ziyaretleri; stok durumu, ürün seçimi ve teknik ihtiyaçları yerinde netleştirmenin temelidir.",
      "Dayıoğlu’nun yüzü sahadadır — katalog değil, hesap veren ekip.",
    ],
    image: "/images/news/satis-ekibi-araclari.jpg",
    imageFit: "cover",
    imageAlt: "Dayıoğlu Petrol satış ekibi araçları — Petrol Ofisi kurumsal kimlik",
    tags: ["Saha", "Petrol Ofisi"],
  },
  {
    slug: "petrol-ofisi-chevron-isbirligi",
    title: "Petrol Ofisi ve Chevron’dan Dev İşbirliği",
    date: "2018-05-08",
    summary:
      "Petrol Ofisi ile Chevron Brands International arasında madeni yağ alanında lisans, üretim ve işbirliği.",
    body: [
      "Petrol Ofisi ile Chevron Brands International LLC arasında madeni yağ alanında lisans, üretim ve işbirliği anlaşması duyuruldu.",
      "Dayıoğlu Petrol’ün Texaco–Chevron bölge deneyimi bu tarihsel işbirliğinin saha mirasıdır.",
      "Bugün ana yetkimiz Petrol Ofisi distribütörlüğüdür; miras marka deneyimini aynı kalite disipliniyle taşıyoruz.",
    ],
    image: "/images/news/petrol-ofisi-chevron-isbirligi.jpg",
    imageFit: "cover",
    imageAlt: "Petrol Ofisi ve Chevron madeni yağ işbirliği",
    tags: ["Chevron", "Petrol Ofisi"],
  },
  {
    slug: "dayioglu-kuba",
    title: "Zamanın Durduğu Yere Yolculuk: Küba",
    date: "2019-10-05",
    summary:
      "Petrol Ofisi ve Dayıoğlu Petrol organizasyonu ile 28 Eylül – 5 Ekim 2019 Küba seyahati.",
    body: [
      "Petrol Ofisi ve Dayıoğlu Petrol organizasyonu ile 28 Eylül – 5 Ekim 2019 tarihlerinde Küba’ya yolculuk düzenlendi.",
      "İş ortaklarımızla paylaşılan bu deneyim, uzun soluklu işbirliklerini güçlendiren bir yolculuktu.",
      "Dayıoğlu için müşteri ilişkisi yalnızca ürün satışı değil; güven ve ortak gelecek inşasıdır.",
    ],
    image: "/images/news/dayioglu-kuba.jpg",
    imageFit: "cover",
    imageAlt: "Dayıoğlu Petrol ve Petrol Ofisi Küba organizasyonu",
    tags: ["Organizasyon"],
  },
  {
    slug: "dayyioglu-dubai-gezisi",
    title: "Dayıoğlu Petrol Güneşin Ülkesi Dubai’de",
    date: "2018-09-14",
    summary:
      "13–16 Eylül 2018 Petrol Ofisi Madeni Yağlar Dubai seyahati — Dukes Dubai toplu fotoğraf.",
    body: [
      "Orta Doğu’nun kalbi Dubai’de, 13–16 Eylül 2018 tarihinde Petrol Ofisi Madeni Yağlar organizasyonuyla seyahat gerçekleştirdik.",
      "Dukes Dubai önünde çekilen toplu fotoğraf, iş ortaklarımızla paylaştığımız bu özel deneyimin belgesidir.",
      "Küresel marka ilişkilerini yerelde stok ve hizmete dönüştürmek Dayıoğlu’nun iş modelidir.",
    ],
    image: "/images/news/dayyioglu-dubai-gezisi.jpg",
    imageFit: "cover",
    imageAlt: "Dayıoğlu Petrol Dubai seyahati 13-16 Eylül 2018 — Petrol Ofisi",
    tags: ["Organizasyon"],
  },
  {
    slug: "maxima-usta-bulusmalari",
    title: "Petrol Ofisi Maxima Usta Buluşmaları 2018",
    date: "2018-04-20",
    summary:
      "Maxima motor yağları usta buluşmalarında saha eğitimi ve ürün bilgisi paylaşıldı.",
    body: [
      "Maxima Usta Buluşmaları’nda doğru yağ seçimi, OEM uyumu ve uygulama bilgisi ustalarla paylaşıldı.",
      "Eğitim; Dayıoğlu’nun ‘yağı satmak yetmez’ yaklaşımının parçasıdır.",
      "Bugün de madeni yağ eğitimleri ve saha tavsiyesi hizmet portföyümüzdedir.",
    ],
    image: "/images/news/maxima-usta-bulusmalari.jpg",
    imageFit: "cover",
    imageAlt: "Petrol Ofisi Maxima Usta Buluşmaları 2018",
    tags: ["Maxima", "Eğitim"],
  },
  {
    slug: "2019-pazar-lideri-hatirasi",
    title: "2019 Yılı Türkiye Madeni Yağ Pazar Liderliği Hatırası",
    date: "2019-12-28",
    summary: "2019 Türkiye madeni yağ pazar liderliği hatırası ve teşekkür mesajı.",
    body: [
      "2019 pazar liderliği, tüm distribütör ağı ve saha ekiplerinin ortak başarısıdır.",
      "Dayıoğlu Petrol olarak İstanbul Anadolu yakasında bu başarının parçası olmaktan gurur duyuyoruz.",
      "Aynı disiplinle stok, teknik ve sevkiyatta süreklilik sağlıyoruz.",
    ],
    image: "/images/news/2019-pazar-lideri-hatirasi.jpg",
    imageFit: "cover",
    imageAlt: "2019 Türkiye madeni yağ pazar liderliği hatırası",
    tags: ["Pazar Liderliği"],
  },
  {
    slug: "petrolofisi-adaptech-maxima",
    title: "Maxima motor yağları Adaptech teknolojisi ile yenilendi",
    date: "2017-08-30",
    summary:
      "Adaptech teknolojisiyle yenilenen Maxima, her koşulda tam koruma sunar — OEM onayı kritiktir.",
    body: [
      "Adaptech teknolojisiyle yenilenen Maxima, her koşulda tam koruma sunmayı hedefler.",
      "OEM spesifikasyonları (VW, MB, BMW, PSA vb.) ürün seçiminde belirleyicidir; yalnızca viskozite yetmez.",
      "Doğru Maxima hattı için araç yağ sorgulama aracımızı kullanın veya ücretsiz keşif talep edin.",
    ],
    image: "/images/news/petrolofisi-adaptech-maxima.jpeg",
    imageFit: "contain",
    imageAlt: "Petrol Ofisi Maxima Adaptech teknolojisi — CX 5W-30",
    tags: ["Maxima", "Teknoloji"],
  },
];

export function getNews(slug: string) {
  return newsArticles.find((a) => a.slug === slug);
}
