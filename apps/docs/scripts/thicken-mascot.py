"""Jiumaru with thicker lines, for where the drawing is shown small.

Her drawing, unchanged, with a stroke of its own colour around it. The glasses keep their edge, so
their shine stays open, and the beak gets half.

  python3 apps/docs/scripts/thicken-mascot.py
"""

import re
from pathlib import Path

PUBLIC = Path(__file__).parent.parent / "public"
# in the units of mascot.svg: how wide the drawing is, and her line as it is there
WIDTH = 1339
LINE = 12.05

ALL = "M-99-99H1500V1900H-99z"
GLASSES = "M390 486V740H620V630H780V740H1000V486z"
BEAK = "M620 630H780V790H620z"


def thicken(svg: str, shown_px: float, line_px: float) -> str:
    drawing = re.search(r' d="([^"]+)"', svg)[1]
    extra = round((line_px / shown_px * WIDTH - LINE) * 10)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} 1734" fill="currentColor">'
        f'<clipPath id="lines"><path clip-rule="evenodd" d="{ALL}{GLASSES}{BEAK}"/></clipPath>'
        f'<clipPath id="beak"><path d="{BEAK}"/></clipPath>'
        f'<path id="p" transform="translate(0 1734) scale(.1 -.1)" d="{drawing}"/>'
        '<g stroke="currentColor" stroke-linejoin="round">'
        f'<g clip-path="url(#lines)"><use href="#p" stroke-width="{extra}"/></g>'
        f'<g clip-path="url(#beak)"><use href="#p" stroke-width="{extra // 2}"/></g>'
        "</g></svg>\n"
    )


mascot = (PUBLIC / "mascot.svg").read_text()
# the widths they have in globals.css, and the line on screen: on the showcase as thick as its
# speech bubble, stepping while a page loads as thick as the chicks in the header and the footer
(PUBLIC / "mascot-small.svg").write_text(thicken(mascot, 160, 2.5))
(PUBLIC / "mascot-tiny.svg").write_text(thicken(mascot, 96, 1.5))
