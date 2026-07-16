import fitz, os, glob
base = r"C:\Users\DESTİNA MİRA\dayioglu-petrol\public\catalogs"
for path in glob.glob(os.path.join(base, "*.pdf")):
    doc = fitz.open(path)
    text = "\n".join(page.get_text() for i, page in enumerate(doc) if i < 10)
    out = path.replace(".pdf", "_preview.txt")
    open(out, "w", encoding="utf-8").write(text[:15000])
    print(os.path.basename(path), len(doc), "pages")
