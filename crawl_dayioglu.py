import urllib.request
import re

ua = {"User-Agent": "Mozilla/5.0"}
urls = [
    "https://dayioglupetrol.com.tr/",
    "https://dayioglupetrol.com.tr/page/karsilastirma-tablosu",
    "https://dayioglupetrol.com.tr/page/karsilastirma",
    "https://dayioglupetrol.com.tr/product-list",
]

out = open("crawl_out.txt", "w", encoding="utf-8")
for u in urls:
    try:
        req = urllib.request.Request(u, headers=ua)
        data = urllib.request.urlopen(req, timeout=40).read().decode("utf-8", "ignore")
        out.write(f"\n=== {u} len={len(data)}\n")
        for m in re.findall(
            r"https?://(?:www\.)?(?:facebook|instagram|twitter|linkedin|youtube|x)\.com/[^\"'\s<>]+",
            data,
            re.I,
        ):
            out.write(f"SOC {m}\n")
        for m in re.findall(r"mailto:[^\"'\s<>]+", data, re.I):
            out.write(f"MAIL {m}\n")
        for l in sorted(set(re.findall(r'href=["\']([^"\']+)["\']', data))):
            low = l.lower()
            if any(
                k in low
                for k in [
                    "product",
                    "urun",
                    "texol",
                    "petrol",
                    "karsilastirma",
                    "compare",
                    "maxima",
                    "petrofer",
                ]
            ):
                out.write(f"L {l}\n")
    except Exception as e:
        out.write(f"FAIL {u} {e}\n")

# sitemap-ish product pages
for path in [
    "/page/refrigeration-oil",
    "/product/texol",
    "/urunler/petrol-ofisi",
]:
    u = "https://dayioglupetrol.com.tr" + path
    try:
        req = urllib.request.Request(u, headers=ua)
        data = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        titles = re.findall(r"<h[123][^>]*>(.*?)</h[123]>", data, re.I | re.S)
        out.write(f"\n=== titles {u}\n")
        for t in titles[:40]:
            clean = re.sub("<[^>]+>", "", t)
            clean = re.sub(r"\s+", " ", clean).strip()
            if clean:
                out.write(clean + "\n")
    except Exception as e:
        out.write(f"FAIL {u} {e}\n")

out.close()
print("done")
