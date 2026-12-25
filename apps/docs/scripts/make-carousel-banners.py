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
BIRD, TOP = 696, 45  # how wide the mascot is, and where its hair starts
SIDE, MIDDLE = 185, 150  # the middle of each half, from its own side and from the top

WORDS = {
    'zh-Hant': ('ChenYuluoyan*', 215, {'cool': '耍帥', 'cute': '可愛', 'bye': '下班'}),
    'en': ('ShantellSans*', 140, {'cool': 'CO OL', 'cute': 'CU TE', 'bye': 'BYE BYE'}),
    'ja': ('YuseiMagic*', 145, {'cool': '最高', 'cute': 'かわ いい', 'bye': '退勤'}),
    'ko': ('GamjaFlower*', 190, {'cool': '최고', 'cute': '귀욤', 'bye': '퇴근'}),
}


def letters(font, text, size, x):
    """The outlines of a text, with its ink centred on x and MIDDLE."""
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
    pen = SVGPathPen(glyphs, ntos=lambda n: f'{n:.1f}'.rstrip('0').rstrip('.'))
    draw(pen, x - (x0 + x1) / 2, MIDDLE - (y0 + y1) / 2)
    return f'<path d="{pen.getCommands()}"/>'


mascot = (public / 'mascot.svg').read_text()
_, _, w, h = map(float, re.search(r'viewBox="([^"]+)"', mascot)[1].split())
bird = re.search(r'<g .*</g>', mascot, re.S)[0]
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
            f'<svg x="{(W - BIRD) / 2:g}" y="{TOP}" width="{BIRD}" height="{BIRD * h / w:.0f}" viewBox="0 0 {w:g} {h:g}">{bird}</svg>'
            f'{letters(font, left, size, SIDE)}{letters(font, right, size, W - SIDE)}</svg>\n'
        )
