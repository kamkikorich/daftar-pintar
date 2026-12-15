"""Verify Section C geometry and renders for the ID form."""
import io
import json
import subprocess
import sys
from pathlib import Path

import pymupdf as mu
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "artifacts/web/sectionc"
CHECKS = []
BOX = (30, 552, 585, 602)


def check(cond, msg):
    if not cond:
        raise AssertionError(msg)


def span(page, text):
    rects = page.search_for(text)
    if not rects:
        raise AssertionError("span not found: " + text)
    r = rects[0]
    for x in rects[1:]:
        r |= x
    return {"bbox": [r.x0, r.y0, r.x1, r.y1]}


def sig_rect(page):
    for img in page.get_images(full=True):
        if img[7] == "Sig":
            return page.get_image_rects(img[0])[0], img
    return None, None


def crop(path, dpi, out):
    doc = mu.open(path)
    page = doc[0]
    pix = page.get_pixmap(dpi=dpi, clip=mu.Rect(*BOX))
    Image.open(io.BytesIO(pix.tobytes("png"))).save(out)
    doc.close()


def poppler(path, dpi, out):
    base = str(out)[:-4]
    subprocess.run(
        ["pdftoppm", "-r", str(dpi), "-singlefile", "-png", str(path), base],
        check=True,
        capture_output=True,
    )
    im = Image.open(base + ".png")
    s = dpi / 72
    im.crop(tuple(round(v * s) for v in BOX)).save(out)


def dark_bbox(path):
    im = Image.open(path).convert("L")
    return im.point(lambda v: 255 if v < 128 else 0).getbbox()


def main():
    meta = json.loads((OUT / "manifest.json").read_text())
    texts = {}
    for m in meta:
        pdf = OUT / (m["id"] + ".pdf")
        doc = mu.open(pdf)
        page = doc[0]
        sec = m["section"]
        mid = (sec["signLine"]["x1"] + sec["signLine"]["x2"]) / 2
        dmid = (sec["dateLine"]["x1"] + sec["dateLine"]["x2"]) / 2
        nb = span(page, m["name"])["bbox"]
        db = span(page, m["dateText"])["bbox"]
        texts[m["id"]] = [
            (s["text"], tuple(round(v, 2) for v in s["bbox"]))
            for b in page.get_text("dict")["blocks"]
            if b.get("type") == 0
            for line in b["lines"]
            for s in line["spans"]
        ]
        check(abs((nb[0] + nb[2]) / 2 - mid) < 0.2, m["id"] + " name centre")
        check(nb[0] >= sec["signLine"]["x1"] and nb[2] <= sec["signLine"]["x2"], m["id"] + " name outside line")
        check(nb[3] <= sec["signLine"]["y"] - 2, m["id"] + " name touches line")
        check(abs((db[0] + db[2]) / 2 - dmid) < 0.2, m["id"] + " date centre")
        check(db[0] >= sec["dateLine"]["x1"] and db[2] <= sec["dateLine"]["x2"], m["id"] + " date outside line")
        gap = sec["dateLine"]["y"] - db[3]
        check(1 <= gap <= 5, m["id"] + " date gap " + str(gap))
        check(db[2] - db[0] <= sec["dateLine"]["x2"] - sec["dateLine"]["x1"], m["id"] + " date too wide")

        if m["sig"]:
            rect, img = sig_rect(page)
            check(rect, m["id"] + " signature image missing")
            check(abs((rect.x0 + rect.x1) / 2 - mid) < 0.2, m["id"] + " signature centre")
            check(rect.x0 >= sec["signLine"]["x1"] and rect.x1 <= sec["signLine"]["x2"], m["id"] + " signature outside line")
            check(rect.y1 <= nb[1] - 1.5, m["id"] + " signature overlaps name")
            check(rect.y0 >= 557, m["id"] + " signature touches declaration")
            aspect = rect.width / rect.height
            src = img[2] / img[3]
            check(abs(aspect - src) < 0.01 * src, m["id"] + " signature aspect changed")
            check(m["fit"] is not None, m["id"] + " missing fit metadata")
        else:
            check(sig_rect(page)[0] is None, m["id"] + " unexpected signature")
        CHECKS.append(m["id"] + " bbox")

        for dpi in (300, 600):
            pop = OUT / f'{m["id"]}-pop-{dpi}.png'
            mup = OUT / f'{m["id"]}-mupdf-{dpi}.png'
            poppler(pdf, dpi, str(pop))
            crop(pdf, dpi, mup)
            check(pop.exists() and mup.exists(), m["id"] + f" render {dpi}")
            bb1, bb2 = dark_bbox(pop), dark_bbox(mup)
            check(bb1 and bb2, m["id"] + f" blank render {dpi}")
            check(
                max(abs(a - b) for a, b in zip(bb1, bb2)) <= 8,
                m["id"] + f" engines differ {dpi}: {bb1} {bb2}",
            )
            CHECKS.append(m["id"] + f" render {dpi}")
        doc.close()

    base = texts["name-only"]
    check(texts["medium"] == base, "signature shifted dynamic text")
    CHECKS.append("no text shift with signature")
    print(len(CHECKS), "PASS")
    for c in CHECKS:
        print("PASS", c)


if __name__ == "__main__":
    sys.exit(main())
