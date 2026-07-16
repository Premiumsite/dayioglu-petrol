from PIL import Image, ImageEnhance, ImageFilter, ImageDraw
from pathlib import Path

root = Path("public/images")
about = Image.open(root / "hero/about.jpg").convert("RGB")

# Upscale facility photo for sharper hero use
hero_bg = about.resize((about.width * 2, about.height * 2), Image.Resampling.LANCZOS)
hero_bg = ImageEnhance.Contrast(hero_bg).enhance(1.12)
hero_bg = ImageEnhance.Color(hero_bg).enhance(1.08)
hero_bg = ImageEnhance.Sharpness(hero_bg).enhance(1.35)
hero_bg.save(root / "hero/facility-hq.jpg", "JPEG", quality=92, optimize=True)

# Engineering service visual from facility photo with cinematic grade
eng = about.resize((1200, 900), Image.Resampling.LANCZOS)
eng = ImageEnhance.Contrast(eng).enhance(1.15)
eng = ImageEnhance.Color(eng).enhance(0.95)
overlay = Image.new("RGB", eng.size, (8, 12, 20))
eng = Image.blend(eng, overlay, 0.28)
# subtle vignette
v = Image.new("L", eng.size, 0)
d = ImageDraw.Draw(v)
d.ellipse((-200, -150, eng.width + 200, eng.height + 150), fill=255)
v = v.filter(ImageFilter.GaussianBlur(80))
base = Image.new("RGB", eng.size, (5, 8, 14))
eng = Image.composite(eng, base, v)
eng.save(root / "services/muhendislik.jpg", "JPEG", quality=90, optimize=True)

# Upscale other service images
for name in ["lab.jpg", "diagnostic.jpg", "egitim.jpg"]:
    p = root / "services" / name
    im = Image.open(p).convert("RGB")
    im = im.resize((im.width * 2, im.height * 2), Image.Resampling.LANCZOS)
    im = ImageEnhance.Sharpness(im).enhance(1.25)
    im = ImageEnhance.Contrast(im).enhance(1.08)
    im.save(p, "JPEG", quality=90, optimize=True)

# Sevkiyat visual from product-group + dark grade
pg = Image.open(root / "hero/product-group.png").convert("RGBA")
canvas = Image.new("RGB", (1200, 900), (14, 18, 28))
# place product centered
scale = min(900 / pg.width, 700 / pg.height)
nw, nh = int(pg.width * scale), int(pg.height * scale)
pg2 = pg.resize((nw, nh), Image.Resampling.LANCZOS)
canvas.paste(pg2, ((1200 - nw) // 2, (900 - nh) // 2), pg2)
canvas = ImageEnhance.Contrast(canvas).enhance(1.1)
canvas.save(root / "services/sevkiyat.jpg", "JPEG", quality=90, optimize=True)

print("done")
for p in [
    "hero/facility-hq.jpg",
    "services/muhendislik.jpg",
    "services/lab.jpg",
    "services/sevkiyat.jpg",
]:
    im = Image.open(root / p)
    print(p, im.size, (root / p).stat().st_size)
