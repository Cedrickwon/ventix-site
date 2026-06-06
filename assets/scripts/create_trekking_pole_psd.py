from __future__ import annotations

import struct
from dataclasses import dataclass
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "output"
PSD_PATH = OUT / "trekking_pole_detail_template.psd"
PNG_PATH = OUT / "trekking_pole_detail_template_preview.png"

W, H = 860, 9200


def font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    candidates = [
        "/System/Library/Fonts/Supplemental/Arial Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Arial.ttf",
        "/System/Library/Fonts/Supplemental/Helvetica Bold.ttf" if bold else "/System/Library/Fonts/Supplemental/Helvetica.ttf",
        "/Library/Fonts/Arial Bold.ttf" if bold else "/Library/Fonts/Arial.ttf",
    ]
    for p in candidates:
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            pass
    return ImageFont.load_default()


FONT_XS = font(22)
FONT_SM = font(28)
FONT_MD = font(38, True)
FONT_LG = font(58, True)
FONT_XL = font(78, True)


@dataclass
class Layer:
    name: str
    x: int
    y: int
    image: Image.Image
    opacity: int = 255


def rounded_rect(size: tuple[int, int], radius: int, fill, outline=None, width: int = 1) -> Image.Image:
    im = Image.new("RGBA", size, (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), radius=radius, fill=fill, outline=outline, width=width)
    return im


def rect_layer(name: str, x: int, y: int, w: int, h: int, fill, outline=None, width: int = 1, radius: int = 0) -> Layer:
    if radius:
        im = rounded_rect((w, h), radius, fill, outline, width)
    else:
        im = Image.new("RGBA", (w, h), fill)
        if outline:
            d = ImageDraw.Draw(im)
            d.rectangle((0, 0, w - 1, h - 1), outline=outline, width=width)
    return Layer(name, x, y, im)


def text_image(text: str, font_obj, fill, align: str = "left", width: int | None = None, line_gap: int = 8) -> Image.Image:
    lines = text.split("\n")
    dummy = Image.new("RGBA", (10, 10))
    d = ImageDraw.Draw(dummy)
    metrics = [d.textbbox((0, 0), line, font=font_obj) for line in lines]
    tw = width or max(max(1, b[2] - b[0]) for b in metrics)
    line_h = max(b[3] - b[1] for b in metrics) + line_gap
    th = line_h * len(lines) - line_gap + 4
    im = Image.new("RGBA", (tw, th), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    for i, line in enumerate(lines):
        bbox = d.textbbox((0, 0), line, font=font_obj)
        lw = bbox[2] - bbox[0]
        tx = 0 if align == "left" else (tw - lw) // 2 if align == "center" else tw - lw
        d.text((tx, i * line_h), line, font=font_obj, fill=fill)
    return im


def text_layer(name: str, x: int, y: int, text: str, font_obj, fill=(255, 255, 255, 255), width: int | None = None, align: str = "left") -> Layer:
    return Layer(name, x, y, text_image(text, font_obj, fill, align, width))


def image_box(name: str, x: int, y: int, w: int, h: int, label: str = "IMAGE") -> list[Layer]:
    box = rect_layer(name, x, y, w, h, (238, 242, 246, 255), (49, 72, 95, 255), 3, 6)
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    dash = 24
    for i in range(-h, w, dash * 2):
        d.line((i, 0, i + h, h), fill=(190, 202, 214, 255), width=2)
    d.rectangle((0, 0, w - 1, h - 1), outline=(35, 55, 75, 255), width=3)
    label_im = text_image(label, FONT_LG, (30, 48, 66, 255), "center", w)
    im.alpha_composite(label_im, (0, (h - label_im.height) // 2))
    return [box, Layer(name + "_LABEL", x, y, im)]


def feature_card(name: str, x: int, y: int, title: str, body: str) -> list[Layer]:
    layers = [rect_layer(name + "_BG", x, y, 350, 190, (255, 255, 255, 255), (219, 226, 233, 255), 2, 8)]
    layers.append(text_layer(name + "_NO", x + 24, y + 22, title, FONT_MD, (12, 36, 56, 255)))
    layers.append(text_layer(name + "_TEXT", x + 24, y + 82, body, FONT_SM, (78, 88, 98, 255), 300))
    return layers


def build_layers() -> list[Layer]:
    layers: list[Layer] = []
    bg = Image.new("RGBA", (W, H), (246, 248, 250, 255))
    layers.append(Layer("00_BACKGROUND", 0, 0, bg))

    # 01 Hero
    layers.append(rect_layer("01_HERO_DARK_BG", 0, 0, W, 1120, (15, 22, 28, 255)))
    layers.append(rect_layer("01_HERO_BLUE_ACCENT", 0, 0, 18, 1120, (31, 93, 153, 255)))
    layers.append(text_layer("01_HERO_EYEBROW", 64, 86, "OUTDOOR TREKKING POLE", FONT_SM, (125, 181, 236, 255)))
    layers.append(text_layer("01_HERO_TITLE", 64, 142, "TITLE\nMAIN", FONT_LG, (255, 255, 255, 255), 330))
    layers.append(text_layer("01_HERO_SUBTITLE", 68, 340, "SUBTITLE TEXT / KEY BENEFIT", FONT_MD, (211, 220, 230, 255), 460))
    layers += image_box("01_MAIN_PRODUCT_IMAGE", 430, 120, 340, 850)
    layers.append(text_layer("01_HERO_BADGES", 64, 965, "POINT 01   POINT 02   POINT 03", FONT_SM, (255, 255, 255, 255), 720))

    # 02 Problem
    y = 1120
    layers.append(rect_layer("02_SECTION_BG", 0, y, W, 780, (255, 255, 255, 255)))
    layers.append(text_layer("02_TITLE", 64, y + 70, "PROBLEM TITLE", FONT_LG, (15, 22, 28, 255)))
    layers.append(text_layer("02_SUBTEXT", 64, y + 150, "TEXT AREA - customer pain points", FONT_SM, (86, 96, 107, 255), 620))
    for i, label in enumerate(["PAIN 01", "PAIN 02", "PAIN 03"]):
        px = 64 + i * 244
        layers.append(rect_layer(f"02_{label}_CARD", px, y + 260, 210, 330, (244, 247, 250, 255), (221, 228, 235, 255), 2, 8))
        layers.append(text_layer(f"02_{label}_TEXT", px + 22, y + 295, label + "\nTEXT", FONT_MD, (34, 52, 70, 255), 165, "center"))
    layers += image_box("02_GIF_DEMO_SLOT", 64, y + 630, 732, 110, "GIF")

    # 03 Key Features
    y = 1900
    layers.append(rect_layer("03_FEATURE_BG", 0, y, W, 1040, (238, 243, 247, 255)))
    layers.append(text_layer("03_TITLE", 64, y + 70, "KEY FEATURES", FONT_LG, (15, 22, 28, 255)))
    layers += feature_card("03_FEATURE_01", 64, y + 180, "01", "TEXT / LIGHTWEIGHT")
    layers += feature_card("03_FEATURE_02", 446, y + 180, "02", "TEXT / LOCK SYSTEM")
    layers += feature_card("03_FEATURE_03", 64, y + 410, "03", "TEXT / GRIP")
    layers += feature_card("03_FEATURE_04", 446, y + 410, "04", "TEXT / TIP")
    layers += image_box("03_WIDE_PRODUCT_SCENE", 64, y + 660, 732, 300)

    # 04 Detail closeups
    y = 2940
    layers.append(rect_layer("04_DETAIL_BG", 0, y, W, 1320, (255, 255, 255, 255)))
    layers.append(text_layer("04_TITLE", 64, y + 70, "DETAIL CUT", FONT_LG, (15, 22, 28, 255)))
    details = [("GRIP IMAGE", "GRIP TEXT"), ("STRAP IMAGE", "STRAP TEXT"), ("LOCK IMAGE", "LOCK TEXT"), ("TIP IMAGE", "TIP TEXT")]
    for i, (img_label, txt) in enumerate(details):
        row = i // 2
        col = i % 2
        px = 64 + col * 382
        py = y + 180 + row * 520
        layers += image_box(f"04_DETAIL_{i+1:02d}_{img_label.replace(' ', '_')}", px, py, 350, 330)
        layers.append(text_layer(f"04_DETAIL_{i+1:02d}_TEXT", px, py + 352, txt + "\nTEXT AREA", FONT_SM, (60, 70, 80, 255), 350))

    # 05 GIF/use sequence
    y = 4260
    layers.append(rect_layer("05_GIF_SECTION_BG", 0, y, W, 900, (19, 30, 40, 255)))
    layers.append(text_layer("05_TITLE", 64, y + 70, "HOW TO USE", FONT_LG, (255, 255, 255, 255)))
    layers.append(text_layer("05_SUBTEXT", 64, y + 150, "GIF SLOT + STEP TEXT", FONT_SM, (205, 216, 226, 255), 600))
    layers += image_box("05_MAIN_GIF_SLOT", 64, y + 240, 732, 430, "GIF")
    for i in range(3):
        layers.append(rect_layer(f"05_STEP_{i+1}_BG", 64 + i * 244, y + 710, 210, 105, (38, 58, 78, 255), None, 1, 6))
        layers.append(text_layer(f"05_STEP_{i+1}_TEXT", 86 + i * 244, y + 737, f"STEP {i+1}\nTEXT", FONT_XS, (255, 255, 255, 255), 165, "center"))

    # 06 Size/spec
    y = 5160
    layers.append(rect_layer("06_SPEC_BG", 0, y, W, 1050, (250, 251, 252, 255)))
    layers.append(text_layer("06_TITLE", 64, y + 70, "SIZE & SPEC", FONT_LG, (15, 22, 28, 255)))
    layers += image_box("06_SIZE_DIAGRAM_IMAGE", 64, y + 180, 330, 720)
    layers.append(rect_layer("06_TABLE_BG", 430, y + 180, 366, 720, (255, 255, 255, 255), (218, 226, 234, 255), 2, 6))
    for i in range(8):
        ly = y + 180 + i * 90
        layers.append(rect_layer(f"06_TABLE_ROW_{i+1}", 430, ly, 366, 1, (218, 226, 234, 255)))
        layers.append(text_layer(f"06_SPEC_LABEL_{i+1}", 454, ly + 28, "SPEC", FONT_XS, (42, 55, 70, 255)))
        layers.append(text_layer(f"06_SPEC_VALUE_{i+1}", 600, ly + 28, "TEXT", FONT_XS, (92, 101, 111, 255)))

    # 07 Scene gallery
    y = 6210
    layers.append(rect_layer("07_SCENE_BG", 0, y, W, 1080, (255, 255, 255, 255)))
    layers.append(text_layer("07_TITLE", 64, y + 70, "SCENE IMAGE", FONT_LG, (15, 22, 28, 255)))
    layers += image_box("07_OUTDOOR_LARGE_IMAGE", 64, y + 180, 732, 470)
    layers += image_box("07_SMALL_IMAGE_LEFT", 64, y + 690, 350, 260)
    layers += image_box("07_SMALL_IMAGE_RIGHT", 446, y + 690, 350, 260)

    # 08 Comparison
    y = 7290
    layers.append(rect_layer("08_COMPARE_BG", 0, y, W, 880, (237, 242, 246, 255)))
    layers.append(text_layer("08_TITLE", 64, y + 70, "COMPARISON", FONT_LG, (15, 22, 28, 255), 730))
    layers.append(rect_layer("08_COMPARE_TABLE_BG", 64, y + 190, 732, 540, (255, 255, 255, 255), (212, 222, 232, 255), 2, 6))
    for i in range(6):
        layers.append(rect_layer(f"08_TABLE_LINE_{i}", 64, y + 190 + i * 90, 732, 1, (212, 222, 232, 255)))
    layers.append(rect_layer("08_TABLE_CENTER_LINE", 430, y + 190, 1, 540, (212, 222, 232, 255)))
    layers.append(text_layer("08_LEFT_HEAD", 96, y + 220, "OUR PRODUCT", FONT_SM, (31, 93, 153, 255), 300, "center"))
    layers.append(text_layer("08_RIGHT_HEAD", 466, y + 220, "OTHER", FONT_SM, (87, 98, 110, 255), 300, "center"))
    for i in range(4):
        layers.append(text_layer(f"08_COMPARE_TEXT_{i+1}", 96, y + 315 + i * 90, "TEXT", FONT_XS, (66, 76, 86, 255), 640))

    # 09 Package/CTA
    y = 8170
    layers.append(rect_layer("09_PACKAGE_BG", 0, y, W, 1030, (15, 22, 28, 255)))
    layers.append(text_layer("09_TITLE", 64, y + 70, "PACKAGE / OPTIONS", FONT_LG, (255, 255, 255, 255), 730))
    layers += image_box("09_PACKAGE_IMAGE", 64, y + 180, 732, 430)
    layers.append(text_layer("09_NOTICE_TEXT", 64, y + 660, "NOTICE / OPTION TEXT / BUYING GUIDE", FONT_SM, (210, 220, 230, 255), 730))
    layers.append(rect_layer("09_FINAL_CTA_BG", 64, y + 800, 732, 120, (31, 93, 153, 255), None, 1, 6))
    layers.append(text_layer("09_FINAL_CTA_TEXT", 64, y + 830, "FINAL TITLE / CTA TEXT", FONT_MD, (255, 255, 255, 255), 732, "center"))
    return layers


def flatten(layers: Iterable[Layer]) -> Image.Image:
    base = Image.new("RGBA", (W, H), (255, 255, 255, 255))
    for layer in layers:
        base.alpha_composite(layer.image, (layer.x, layer.y))
    return base


def pad4(data: bytes) -> bytes:
    return data + b"\0" * ((4 - len(data) % 4) % 4)


def pascal_name(name: str) -> bytes:
    raw = name.encode("macroman", "replace")[:255]
    data = bytes([len(raw)]) + raw
    return data + b"\0" * ((4 - len(data) % 4) % 4)


def channel_bytes(layer_im: Image.Image, channel_index: int) -> bytes:
    rgba = layer_im.convert("RGBA")
    ch = rgba.getchannel(channel_index)
    return b"\0\0" + ch.tobytes()


def write_psd(path: Path, layers: list[Layer], composite: Image.Image) -> None:
    layer_records = bytearray()
    layer_channels = bytearray()

    for layer in layers:
        im = layer.image.convert("RGBA")
        w, h = im.size
        channels = [0, 1, 2, 3]
        ch_data = [channel_bytes(im, c) for c in channels]
        top, left, bottom, right = layer.y, layer.x, layer.y + h, layer.x + w

        rec = bytearray()
        rec += struct.pack(">iiii", top, left, bottom, right)
        rec += struct.pack(">H", 4)
        for ch_id, data in zip([0, 1, 2, -1], ch_data):
            rec += struct.pack(">hI", ch_id, len(data))
        rec += b"8BIM" + b"norm"
        rec += struct.pack(">BBBB", layer.opacity, 0, 8, 0)
        extra = b""
        extra += struct.pack(">I", 0)  # layer mask data
        extra += struct.pack(">I", 0)  # blending ranges
        extra += pascal_name(layer.name)
        rec += struct.pack(">I", len(extra)) + extra

        layer_records += rec
        for data in ch_data:
            layer_channels += data

    layer_info = struct.pack(">h", len(layers)) + layer_records + layer_channels
    if len(layer_info) % 2:
        layer_info += b"\0"
    layer_mask_info = struct.pack(">I", len(layer_info)) + layer_info + struct.pack(">I", 0)

    rgb = composite.convert("RGB")
    composite_data = b"\0\0" + rgb.getchannel(0).tobytes() + rgb.getchannel(1).tobytes() + rgb.getchannel(2).tobytes()

    with path.open("wb") as f:
        f.write(b"8BPS")
        f.write(struct.pack(">H", 1))
        f.write(b"\0" * 6)
        f.write(struct.pack(">HIIHH", 3, H, W, 8, 3))
        f.write(struct.pack(">I", 0))  # color mode data
        f.write(struct.pack(">I", 0))  # image resources
        f.write(struct.pack(">I", len(layer_mask_info)))
        f.write(layer_mask_info)
        f.write(composite_data)


def main() -> None:
    OUT.mkdir(exist_ok=True)
    layers = build_layers()
    composite = flatten(layers)
    composite.convert("RGB").save(PNG_PATH, "PNG", optimize=True)
    write_psd(PSD_PATH, layers, composite)
    print(PSD_PATH)
    print(PNG_PATH)
    print(f"layers={len(layers)} size={W}x{H}")


if __name__ == "__main__":
    main()
