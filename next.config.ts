import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy PHP / flat pages
      { source: "/iletisim.php", destination: "/iletisim", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/page/karsilastirma", destination: "/karsilastirma", permanent: true },
      { source: "/page/arac-yag-sorgulama", destination: "/arac-yag-sorgulama", permanent: true },
      { source: "/page/teklif-formu", destination: "/teklif", permanent: true },
      { source: "/page/videolar", destination: "/videolar", permanent: true },
      { source: "/page/haberler", destination: "/haberler", permanent: true },
      { source: "/page/kurumsal", destination: "/kurumsal", permanent: true },
      { source: "/page/iletisim", destination: "/iletisim", permanent: true },
      { source: "/page/hizmetler", destination: "/hizmetler", permanent: true },
      { source: "/page/kataloglar", destination: "/kataloglar", permanent: true },
      { source: "/page/urunler", destination: "/urunler", permanent: true },
      { source: "/lang-change/en", destination: "/en", permanent: true },
      // News archive — preserve Google equity
      {
        source: "/article/haberler/:slug",
        destination: "/haberler/:slug",
        permanent: true,
      },
      {
        source: "/article/:slug",
        destination: "/haberler/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
