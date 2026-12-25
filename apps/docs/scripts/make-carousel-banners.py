"""The banners in the Carousel example: the mascot with a word split round its head.

    pip install fonttools
    python apps/docs/scripts/make-carousel-banners.py <folder with the four title fonts (.ttf)>

The letters are outlines, so the pictures need no font. Writes public/banner/<name>.<lang>.svg.
"""
import pathlib, re, sys
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

public = pathlib.Path(__file__).resolve().parent.parent / 'public'
fonts = pathlib.Path(sys.argv[1])

W, H = 1200, 500
BIRD, TOP, HALO = 696, 45, 9  # how wide the mascot is, where its hair starts, and its white edge
SIDE, MIDDLE = 230, 200  # the middle of each half, from its own side and from the top
EDGE, WIDEST = 25, 440  # a wide one keeps this far from the side and goes behind the mascot; wider still, it shrinks
# the mascot is only an outline; this fills it, hairs included (in the units of mascot.svg, same as .parade in globals.css)
BODY = 'M490 340 500 300H885L880 375 965 435 1040 510 1110 585 1145 660 1205 720V1000H90V880L125 790 165 700 235 590 290 500 355 420 430 370z'

WORDS = {
    'zh-Hant': ('ChenYuluoyan*', 540, {'cool': '耍帥', 'cute': '可愛', 'bye': '下班'}),
    'en': ('ShantellSans*', 300, {'cool': 'CO OL', 'cute': 'CU TE', 'bye': 'BYE BYE'}),
    'ja': ('YuseiMagic*', 300, {'cool': '最高', 'cute': 'かわ いい', 'bye': '退勤'}),
    'ko': ('GamjaFlower*', 400, {'cool': '최고', 'cute': '귀욤', 'bye': '퇴근'}),
}


def letters(font, text, size, right):
    """The outlines of a text, for the left or right of the mascot."""
    glyphs, cmap, widths = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
    k = size / font['head'].unitsPerEm

    def draw(pen, dx, dy):
        for ch in text:
            name = cmap[ord(ch)]
            glyphs[name].draw(TransformPen(pen, (k, 0, 0, -k, dx, dy)))
            dx += widths[name][0] * k

    box = BoundsPen(glyphs)
    draw(box, 0, 0)
    x0, y0, x1, y1 = box.bounds
    if x1 - x0 > WIDEST:
        return letters(font, text, size * WIDEST / (x1 - x0) * 0.999, right)
    # where the mascot is narrow there is more room, so a wide one goes to the top
    top = 30 + (y1 - y0) / 2
    y = top if x1 - x0 > WIDEST - 10 else max(MIDDLE, top)
    x = max(SIDE, EDGE + (x1 - x0) / 2)
    x = W - x if right else x
    pen = SVGPathPen(glyphs, ntos=lambda n: f'{n:.1f}'.rstrip('0').rstrip('.'))
    draw(pen, x - (x0 + x1) / 2, y - (y0 + y1) / 2)
    return f'<path d="{pen.getCommands()}"/>'


mascot = (public / 'mascot.svg').read_text()
_, _, w, h = map(float, re.search(r'viewBox="([^"]+)"', mascot)[1].split())
bird = re.search(r'<g .*</g>', mascot, re.S)[0]
# a white edge round every hair, so the letters behind do not run into them
edge = HALO * 2 * w / BIRD * 10  # the drawing is scaled by 0.1
bird = bird.replace('stroke="none"', f'stroke="#fff" stroke-width="{edge:.0f}" stroke-linejoin="round" paint-order="stroke"')
(public / 'banner').mkdir(exist_ok=True)
for lang, (face, size, words) in WORDS.items():
    font = TTFont(next(fonts.glob(face)))
    if 'fvar' in font:
        font = instantiateVariableFont(font, {a.axisTag: 500 if a.axisTag == 'wght' else a.defaultValue for a in font['fvar'].axes})
    for name, word in words.items():
        left, right = word.split() if ' ' in word else word
        (public / 'banner' / f'{name}.{lang}.svg').write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" color="#111" fill="#111">'
            f'<rect width="{W}" height="{H}" fill="#fff"/>'
            f'{letters(font, left, size, False)}{letters(font, right, size, True)}'
            f'<svg x="{(W - BIRD) / 2:g}" y="{TOP}" width="{BIRD}" height="{BIRD * h / w:.0f}" viewBox="0 0 {w:g} {h:g}"><path fill="#fff" stroke="#fff" stroke-width="110" stroke-linejoin="round" d="{BODY}"/>{bird}</svg></svg>\n'
        )
