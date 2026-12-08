"""Resize the owner's Singapore and Wuhan photos into /public/media.

Run from the repo root:
  python3 scripts/optimize-media.py /path/to/uploads
"""

from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "media"

# Upload prefix -> output name. Prefix matches the files shared with the build.
MAP = {
    "043_wh_stands": "wuhan-biwer-craig-supporters.jpg",
    "044_wh_in_the_stands": "wuhan-biwer-shot.jpg",
    "017_sg_podium": "singapore-winners-podium.jpg",
    "025_wh_arrival": "wuhan-venue-arrival.jpg",
    "006_sg_team_courtside": "singapore-courtside-fan.jpg",
    "007_sg_portrait": "singapore-walkout-12.jpg",
    "008_sg_behind": "singapore-courtside-talk.jpg",
    "009_sg_action_attack": "singapore-drive-turkmenistan.jpg",
    "010_sg_action_dribble_9483": "singapore-dribble-bahrain.jpg",
    "011_sg_action_dribble_under": "singapore-dribble-lights.jpg",
    "012_sg_game_20aug_7daf": "singapore-high-five.jpg",
    "013_sg_game_20aug_huddle": "singapore-huddle.jpg",
    "014_sg_game_22aug": "singapore-drive-22aug.jpg",
    "015_sg_game_25aug": "singapore-drive-25aug.jpg",
    "016_sg_game_26aug": "singapore-ball-26aug.jpg",
    "026_wh_sunset_team_skyline": "wuhan-sunset-river.jpg",
    "029_wh_sunset_team_lineup": "wuhan-sunset-lineup.jpg",
    "030_wh_team_on_court": "wuhan-outdoor-court.jpg",
    "032_wh_portrait": "wuhan-studio-jump.jpg",
    "033_wh_action": "wuhan-points-up.jpg",
    "039_wh_game_18sep_fa2e": "wuhan-finish-18sep.jpg",
    "040_wh_game_18sep_drive": "wuhan-defence-18sep.jpg",
    "041_wh_game_19sep": "wuhan-defence-canada.jpg",
    "042_wh_laughing": "wuhan-pitman-19sep.jpg",
    "045_wh_emotional": "wuhan-walk-off.jpg",
}

NAVY = (10, 46, 77)
SAND = (244, 241, 236)
OCEAN = (126, 196, 217)


def save_photo(src: Path, dest: Path) -> None:
    image = Image.open(src).convert("RGB")
    image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "JPEG", quality=76, optimize=True, progressive=True)
    print(f"{dest.name}\t{image.size[0]}x{image.size[1]}\t{dest.stat().st_size // 1024}KB")


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def brand_card(size: tuple[int, int], dest: Path) -> None:
    width, height = size
    image = Image.new("RGB", size, NAVY)
    draw = ImageDraw.Draw(image)
    display = font("/tmp/fonts/BarlowCondensed-ExtraBold.ttf", int(height * 0.16))
    display_sm = font("/tmp/fonts/BarlowCondensed-Bold.ttf", int(height * 0.11))
    body = font("/usr/share/fonts/truetype/macos/Inter-Regular.ttf", max(18, int(height * 0.032)))
    eyebrow = font("/tmp/fonts/BarlowCondensed-Bold.ttf", max(16, int(height * 0.028)))

    margin = int(width * 0.08)
    draw.rectangle((0, 0, 8, height), fill=OCEAN)
    draw.text((margin, int(height * 0.22)), "COAST TO COURT", fill=OCEAN, font=eyebrow)
    draw.text((margin, int(height * 0.32)), "PERTH SWELL", fill=SAND, font=display)
    # Outlined-style 3x3 sits beside the word on wide cards, under it on squares.
    word = "PERTH SWELL"
    word_width = draw.textlength(word, font=display)
    if width > height:
        draw.text((margin + word_width + 28, int(height * 0.34)), "3x3", fill=OCEAN, font=display_sm)
        sub_y = int(height * 0.58)
    else:
        draw.text((margin, int(height * 0.50)), "3x3", fill=OCEAN, font=display_sm)
        sub_y = int(height * 0.68)
    draw.text(
        (margin, sub_y),
        "Australia's four highest-ranked men.",
        fill=SAND,
        font=body,
    )
    draw.text((margin, sub_y + int(height * 0.06)), "One coast-to-court mission.", fill=SAND, font=body)
    image.save(dest, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"{dest.name}\t{width}x{height}")


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("Pass the uploads directory")
    source = Path(sys.argv[1])
    files = list(source.glob("*.jpg"))
    used = set()
    for prefix, name in MAP.items():
        matches = [path for path in files if path.name.startswith(prefix)]
        if len(matches) != 1:
            raise SystemExit(f"{prefix}: expected 1 file, found {len(matches)}")
        save_photo(matches[0], OUT / name)
        used.add(matches[0].name)
    missing = [path.name for path in files if path.name not in used]
    if missing:
        print("NOT MAPPED", missing)
    public = ROOT / "public"
    public.mkdir(exist_ok=True)
    brand_card((1200, 630), public / "og.jpg")
    brand_card((1600, 900), OUT / "hero-poster.jpg")


if __name__ == "__main__":
    main()
