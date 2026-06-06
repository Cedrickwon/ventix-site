from __future__ import annotations

from pathlib import Path
from xml.sax.saxutils import escape


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "output"
SVG_PATH = OUT / "trekking_pole_figma_template.svg"

W, H = 860, 9200


def rect(x, y, w, h, fill, stroke="none", sw=0, rx=0, extra=""):
    return (
        f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" '
        f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'
    )


def text(x, y, value, size=28, fill="#111820", weight=400, anchor="start", family="Arial"):
    lines = value.split("\n")
    out = [
        f'<text x="{x}" y="{y}" fill="{fill}" font-family="{family}" '
        f'font-size="{size}" font-weight="{weight}" text-anchor="{anchor}">'
    ]
    for i, line in enumerate(lines):
        dy = 0 if i == 0 else size * 1.2
        out.append(f'<tspan x="{x}" dy="{dy}">{escape(line)}</tspan>')
    out.append("</text>")
    return "".join(out)


def image_slot(x, y, w, h, label="IMAGE"):
    pattern_id = f"diag_{x}_{y}".replace("-", "_")
    return f"""
    <defs>
      <pattern id="{pattern_id}" patternUnits="userSpaceOnUse" width="28" height="28" patternTransform="rotate(-35)">
        <line x1="0" y1="0" x2="0" y2="28" stroke="#c8d5df" stroke-width="2"/>
      </pattern>
    </defs>
    <g id="{label}_slot_{x}_{y}">
      {rect(x, y, w, h, "#f1f5f8", "#26394b", 3, 0)}
      {rect(x, y, w, h, f"url(#{pattern_id})", "none", 0, 0)}
      {text(x + w / 2, y + h / 2 + 14, label, 46 if label == "IMAGE" else 58, "#25384a", 700, "middle")}
    </g>
    """


def feature_card(x, y, no, body):
    return f"""
    <g id="feature_{no}">
      {rect(x, y, 350, 190, "#ffffff", "#dbe2e9", 2, 8)}
      {text(x + 24, y + 48, no, 38, "#0c2438", 700)}
      {text(x + 24, y + 112, body, 22, "#4e5862", 400)}
    </g>
    """


def build_svg():
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">',
        rect(0, 0, W, H, "#f6f8fa"),
    ]

    y = 0
    parts += [
        '<g id="01_HERO">',
        rect(0, y, W, 1120, "#0f161c"),
        rect(0, y, 18, 1120, "#1f5d99"),
        text(64, y + 112, "OUTDOOR TREKKING POLE", 22, "#7db5ec", 400),
        text(64, y + 190, "TITLE\nMAIN", 58, "#ffffff", 700),
        text(68, y + 390, "SUBTITLE TEXT / KEY BENEFIT", 34, "#d3dce6", 700),
        image_slot(430, y + 120, 340, 850, "IMAGE"),
        text(64, y + 990, "POINT 01   POINT 02   POINT 03", 24, "#ffffff", 400),
        "</g>",
    ]

    y = 1120
    parts += [
        '<g id="02_PROBLEM">',
        rect(0, y, W, 780, "#ffffff"),
        text(64, y + 115, "PROBLEM TITLE", 58, "#0f161c", 700),
        text(64, y + 185, "TEXT AREA - customer pain points", 28, "#56606b"),
    ]
    for i, label in enumerate(["PAIN 01\nTEXT", "PAIN 02\nTEXT", "PAIN 03\nTEXT"]):
        x = 64 + i * 244
        parts += [rect(x, y + 260, 210, 330, "#f4f7fa", "#dde4eb", 2, 8), text(x + 105, y + 335, label, 30, "#223446", 700, "middle")]
    parts += [image_slot(64, y + 630, 732, 110, "GIF"), "</g>"]

    y = 1900
    parts += [
        '<g id="03_KEY_FEATURES">',
        rect(0, y, W, 1040, "#eef3f7"),
        text(64, y + 115, "KEY FEATURES", 58, "#0f161c", 700),
        feature_card(64, y + 180, "01", "TEXT / LIGHTWEIGHT"),
        feature_card(446, y + 180, "02", "TEXT / LOCK SYSTEM"),
        feature_card(64, y + 410, "03", "TEXT / GRIP"),
        feature_card(446, y + 410, "04", "TEXT / TIP"),
        image_slot(64, y + 660, 732, 300, "IMAGE"),
        "</g>",
    ]

    y = 2940
    parts += [
        '<g id="04_DETAIL_CUT">',
        rect(0, y, W, 1320, "#ffffff"),
        text(64, y + 115, "DETAIL CUT", 58, "#0f161c", 700),
    ]
    detail_labels = ["GRIP TEXT\nTEXT AREA", "STRAP TEXT\nTEXT AREA", "LOCK TEXT\nTEXT AREA", "TIP TEXT\nTEXT AREA"]
    for i, label in enumerate(detail_labels):
        row, col = divmod(i, 2)
        x, yy = 64 + col * 382, y + 180 + row * 520
        parts += [image_slot(x, yy, 350, 330, "IMAGE"), text(x, yy + 380, label, 22, "#3c4650")]
    parts.append("</g>")

    y = 4260
    parts += [
        '<g id="05_HOW_TO_USE_GIF">',
        rect(0, y, W, 900, "#131e28"),
        text(64, y + 115, "HOW TO USE", 58, "#ffffff", 700),
        text(64, y + 185, "GIF SLOT + STEP TEXT", 28, "#cdd8e2"),
        image_slot(64, y + 240, 732, 430, "GIF"),
    ]
    for i in range(3):
        x = 64 + i * 244
        parts += [rect(x, y + 710, 210, 105, "#263a4e", "none", 0, 6), text(x + 105, y + 755, f"STEP {i+1}\nTEXT", 20, "#ffffff", 700, "middle")]
    parts.append("</g>")

    y = 5160
    parts += [
        '<g id="06_SIZE_SPEC">',
        rect(0, y, W, 1050, "#fafbfc"),
        text(64, y + 115, "SIZE & SPEC", 58, "#0f161c", 700),
        image_slot(64, y + 180, 330, 720, "IMAGE"),
        rect(430, y + 180, 366, 720, "#ffffff", "#dae2ea", 2, 6),
    ]
    for i in range(8):
        yy = y + 180 + i * 90
        parts += [rect(430, yy, 366, 1, "#dae2ea"), text(454, yy + 55, "SPEC", 22, "#2a3746"), text(600, yy + 55, "TEXT", 22, "#5c656f")]
    parts.append("</g>")

    y = 6210
    parts += [
        '<g id="07_SCENE_IMAGES">',
        rect(0, y, W, 1080, "#ffffff"),
        text(64, y + 115, "SCENE IMAGE", 58, "#0f161c", 700),
        image_slot(64, y + 180, 732, 470, "IMAGE"),
        image_slot(64, y + 690, 350, 260, "IMAGE"),
        image_slot(446, y + 690, 350, 260, "IMAGE"),
        "</g>",
    ]

    y = 7290
    parts += [
        '<g id="08_COMPARISON">',
        rect(0, y, W, 880, "#edf2f6"),
        text(64, y + 115, "COMPARISON", 58, "#0f161c", 700),
        rect(64, y + 190, 732, 540, "#ffffff", "#d4dee8", 2, 6),
        rect(430, y + 190, 1, 540, "#d4dee8"),
        text(247, y + 255, "OUR PRODUCT", 24, "#1f5d99", 700, "middle"),
        text(613, y + 255, "OTHER", 24, "#57626e", 400, "middle"),
    ]
    for i in range(6):
        parts.append(rect(64, y + 190 + i * 90, 732, 1, "#d4dee8"))
    for i in range(4):
        parts.append(text(96, y + 345 + i * 90, "TEXT", 22, "#424c56"))
    parts.append("</g>")

    y = 8170
    parts += [
        '<g id="09_PACKAGE_CTA">',
        rect(0, y, W, 1030, "#0f161c"),
        text(64, y + 115, "PACKAGE / OPTIONS", 58, "#ffffff", 700),
        image_slot(64, y + 180, 732, 430, "IMAGE"),
        text(64, y + 695, "NOTICE / OPTION TEXT / BUYING GUIDE", 28, "#d2dce6"),
        rect(64, y + 800, 732, 120, "#1f5d99", "none", 0, 6),
        text(430, y + 875, "FINAL TITLE / CTA TEXT", 34, "#ffffff", 700, "middle"),
        "</g>",
    ]

    parts.append("</svg>")
    return "\n".join(parts)


def main():
    OUT.mkdir(exist_ok=True)
    SVG_PATH.write_text(build_svg(), encoding="utf-8")
    print(SVG_PATH)


if __name__ == "__main__":
    main()
