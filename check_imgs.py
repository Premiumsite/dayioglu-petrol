import os
from pathlib import Path

paths = [
    "public/images/services/muhendislik.jpg",
    "public/images/services/lab.jpg",
    "public/images/services/diagnostic.jpg",
    "public/images/services/egitim.jpg",
    "public/images/hero/slide-hq.jpg",
    "public/images/hero/about.jpg",
    "public/images/hero/maximus.png",
]
for p in paths:
    with open(p, "rb") as f:
        b = f.read(20)
    print(p, "size", os.path.getsize(p), "head", b[:12])

try:
    from PIL import Image

    for p in paths:
        try:
            im = Image.open(p)
            print("PIL", p, im.size, im.mode)
        except Exception as e:
            print("PIL FAIL", p, e)
except Exception as e:
    print("no pil", e)
