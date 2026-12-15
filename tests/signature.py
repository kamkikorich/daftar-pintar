"""Compare signed and plain PDFs produced by tests/signature.mjs."""
import io
import re
import sys
from pathlib import Path

from PIL import Image, ImageChops
from pypdf import PdfReader
from pypdf.generic import ArrayObject

try:
    import pymupdf as mu
except ImportError:  # pragma: no cover
    mu = None

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "artifacts/web/signature"
FORMS = ["B1", "S1", "B2", "S2", "ID", "PA", "DOM"]
CHECKED = []


def check(cond, msg):
    if not cond:
        raise AssertionError(msg)


def sig_boxes():
    src = (ROOT / "web/pdf.js").read_text()
    body = re.search(r"const sigBox = \{(.*?)\n\}", src, re.S).group(1)
    out = {}
    for m in re.finditer(
        r"(\w+): \{ x: ([\d.]+), y: ([\d.]+), w: ([\d.]+), h: ([\d.]+) \}", body
    ):
        out[m.group(1)] = tuple(float(m.group(i)) for i in range(2, 6))
    check(set(out) == set(FORMS), "sigBox forms mismatch")
    return out


def contents(page):
    c = page.get("/Contents")
    if isinstance(c, ArrayObject):
        return [o.get_object().get_data() for o in c]
    return [c.get_object().get_data()]


def rotate(page):
    return int(page.get("/Rotate", 0) or 0)


def box(page):
    b = [float(v) for v in page.mediabox]
    return tuple(b)


def image_xobjects(page):
    res = page.get("/Resources")
    if not res:
        return {}
    res = res.get_object()
    xo = res.get("/XObject")
    if not xo:
        return {}
    return xo.get_object()


def matrix(stream):
    m = re.search(
        rb"([-+]?[0-9.]+) ([-+]?[0-9.]+) ([-+]?[0-9.]+) "
        rb"([-+]?[0-9.]+) ([-+]?[0-9.]+) ([-+]?[0-9.]+) cm /Sig Do",
        stream,
    )
    check(m is not None, "signed stream missing image draw")
    return [float(x) for x in m.groups()]


def display_rect(mat, rot):
    a, b, c, d, e, f = mat
    if rot == 0:
        return e, 792 - (f + d), a, d
    check(rot == 90, "unexpected rotation")
    return f, e + c, b, -c


def render(path, dpi=300):
    doc = mu.open(path)
    pages = []
    for p in doc:
        pix = p.get_pixmap(dpi=dpi)
        pages.append(
            Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGB")
        )
    doc.close()
    return pages


def main():
    boxes = sig_boxes()
    for f in FORMS:
        plain = PdfReader(str(OUT / f"{f}-plain.pdf"))
        signed = PdfReader(str(OUT / f"{f}-signed.pdf"))
        check(len(plain.pages) == len(signed.pages), f + " page count")
        for i, (pp, sp) in enumerate(zip(plain.pages, signed.pages)):
            check(box(pp) == box(sp), f + " mediabox")
            check(rotate(pp) == rotate(sp), f + " rotation")
            ps, ss = contents(pp), contents(sp)
            check(len(ps) == 3, f + " plain stream count")
            check(len(ss) == 4, f + " signed stream count")
            check(ps == ss[:3], f + " original streams changed")
            xo = image_xobjects(sp)
            check("/Sig" in xo, f + " missing /Sig xobject")
            check("/Sig" not in image_xobjects(pp), f + " plain has signature")
            img = xo["/Sig"].get_object()
            check(img.get("/Subtype") == "/Image", f + " not an image")
            mat = matrix(ss[3])
            rect = display_rect(mat, rotate(sp))
            cx, cy, cw, ch = boxes[f]
            x, y, w, h = rect
            check(w > 0 and h > 0, f + " empty rect")
            check(
                x >= cx - 0.05 and y >= cy - 0.05
                and x + w <= cx + cw + 0.05 and y + h <= cy + ch + 0.05,
                f + " signature outside measured cell",
            )
            check(abs(x + w / 2 - (cx + cw / 2)) < 0.5, f + " not centred x")
            check(abs(y + h / 2 - (cy + ch / 2)) < 0.5, f + " not centred y")
        check(
            str(signed.metadata.subject or "").startswith("Tandatangan elektronik"),
            f + " signature metadata",
        )
        check(
            plain.metadata is None or not plain.metadata.subject,
            f + " plain metadata",
        )
        CHECKED.append(f + " structure")

    if mu:
        for f in FORMS:
            a = render(str(OUT / f"{f}-plain.pdf"))
            b = render(str(OUT / f"{f}-signed.pdf"))
            check(len(a) == len(b), f + " render pages")
            cx, cy, cw, ch = boxes[f]
            for n, (ia, ib) in enumerate(zip(a, b)):
                diff = ImageChops.difference(ia, ib).convert("L")
                mask = diff.point(lambda v: 255 if v > 8 else 0)
                bbox = mask.getbbox()
                check(bbox is not None, f + " no visible signature")
                check(mask.histogram()[255] > 100, f + " signature too faint")
                px = 300 / 72
                left, top, right, bottom = bbox
                check(
                    left >= (cx - 0.5) * px and top >= (cy - 0.5) * px
                    and right <= (cx + cw + 0.5) * px
                    and bottom <= (cy + ch + 0.5) * px,
                    f + f" pixels outside signature cell p{n + 1}: {bbox}",
                )
                CHECKED.append(f + f" pixels p{n + 1}")
    else:
        print("NOT VERIFIED pixel comparison (pymupdf missing)")

    plain = PdfReader(str(OUT / "Surat-plain.pdf"))
    signed = PdfReader(str(OUT / "Surat-signed.pdf"))
    check(len(plain.pages) == len(signed.pages) == 2, "Surat pages")
    for i, sp in enumerate(signed.pages):
        images = [
            o.get_object()
            for o in image_xobjects(sp).values()
            if o.get_object().get("/Subtype") == "/Image"
        ]
        check(images, f"Surat p{i + 1} signature")
    CHECKED.append("Surat structure")

    print(len(CHECKED), "PASS")
    for c in CHECKED:
        print("PASS", c)


if __name__ == "__main__":
    sys.exit(main())
