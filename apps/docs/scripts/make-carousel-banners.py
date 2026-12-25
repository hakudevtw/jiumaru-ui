"""The banners in the Carousel example: the mascot with a word split round its head.

    pip install fonttools
    python apps/docs/scripts/make-carousel-banners.py <folder with the fonts below (.ttf)>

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
OPEN = 14  # how far the upper half of the beak moves; the lower one goes three times as far
SIDE = 205  # the middle of each half, from its own side
EDGE, WIDEST = 25, 440  # a wide one keeps this far from the side and goes behind the mascot
SQUEEZE = 0.76  # how narrow a wider one may get before it shrinks
# the mascot is only an outline; this fills it, hairs included (in the units of mascot.svg, same as .parade in globals.css)
BODY = 'M490 340 500 300H885L880 375 965 435 1040 510 1110 585 1145 660 1205 720V1000H90V880L125 790 165 700 235 590 290 500 355 420 430 370z'

NATURAL = 0.45  # the scale of letters left as they are; their line is the baseline

# font, how tall the letters are, the line their middles are on, and the words
WORDS = {
    'zh-Hant': ('LXGWWenKaiTC-Bold*', 310, 180, {'cool': '耍帥', 'cute': '可愛', 'bye': '下班'}),
    'en': ('ShantellSans*', 210, 150, {'cool': 'CO OL', 'cute': 'CU TE', 'bye': 'BYE BYE'}),
    'ja': ('YuseiMagic*', 250, 155, {'cool': '最高', 'cute': 'かわ いい', 'bye': '退勤'}),
    # these letters are of different heights by design: 0 leaves them as the font has them
    'ko': ('GamjaFlower*', 0, 355, {'cool': '최강', 'cute': '귀욤', 'bye': '퇴근'}),
}


def write(font, pen, text, sx, sy, dx, dy):
    glyphs, cmap, widths = font.getGlyphSet(), font.getBestCmap(), font['hmtx']
    for ch in text:
        name = cmap[ord(ch)]
        glyphs[name].draw(TransformPen(pen, (sx, 0, 0, -sy, dx, dy)))
        dx += widths[name][0] * sx


def letters(font, pair, tall, line):
    """The outlines left and right of the mascot: as tall as each other, on the same line."""
    boxes = []
    for text in pair:
        box = BoundsPen(font.getGlyphSet())
        write(font, box, text, 1, 1, 0, 0)
        boxes.append(box.bounds)
    if tall:
        tall = min([tall] + [WIDEST / SQUEEZE * (y1 - y0) / (x1 - x0) for x0, y0, x1, y1 in boxes])
    out = ''
    for text, (x0, y0, x1, y1), right in zip(pair, boxes, (False, True)):
        sy = tall / (y1 - y0) if tall else NATURAL
        sx = min(sy, WIDEST / (x1 - x0))
        x = max(SIDE, EDGE + (x1 - x0) * sx / 2)
        x = W - x if right else x
        pen = SVGPathPen(font.getGlyphSet(), ntos=lambda n: f'{n:.1f}'.rstrip('0').rstrip('.'))
        write(font, pen, text, sx, sy, x - (x0 + x1) / 2 * sx, line - ((y0 + y1) / 2 * sy if tall else 0))
        out += f'<path d="{pen.getCommands()}"/>'
    return out


mascot = (public / 'mascot.svg').read_text()
_, _, w, h = map(float, re.search(r'viewBox="([^"]+)"', mascot)[1].split())
bird = re.search(r'<g .*</g>', mascot, re.S)[0]
# a white edge round every hair, so the letters behind do not run into them
edge = HALO * 2 * w / BIRD * 10  # the drawing is scaled by 0.1
bird = bird.replace('stroke="none"', f'stroke="#f5f5f5" stroke-width="{edge:.0f}" stroke-linejoin="round" paint-order="stroke"')
# the middle picture has the beak open: the parts of components/mascot.tsx, as on the home page but wider
source = (public.parent / 'components/mascot.tsx').read_text()
beak, brows = (re.search(name + r" =\s*'([^']+)'", source)[1] for name in ('BEAK', 'BROWS'))
mouth = re.search(r'd="(M662 697[^"]+)"', source)[1]
traced = re.search(r'<g transform="([^"]+)"', bird)[1]
half = f'<path d="{beak}" transform="{traced}"/>'
body = re.search(r'<path d="([^"]+)"', (public / 'mascot-body.svg').read_text())[1]
opened = (
    re.sub(r'<path d="[^"]+"/>', f'<path d="{body}"/>', bird)
    + f'<path d="{brows}" transform="translate(0 -30) {traced}"/><path d="{mouth}"/>'
    + '<clipPath id="u"><path d="M640 640h120v79H640z"/></clipPath><clipPath id="l"><path d="M640 707h120v60H640z"/></clipPath>'
    + f'<g transform="translate(0 -{OPEN})"><g clip-path="url(#u)">{half}</g></g>'
    + f'<g transform="translate(0 {OPEN * 3})"><g clip-path="url(#l)">{half}</g></g>'
)
(public / 'banner').mkdir(exist_ok=True)
for lang, (face, tall, line, words) in WORDS.items():
    font = TTFont(next(fonts.glob(face)))
    if 'fvar' in font:
        font = instantiateVariableFont(font, {a.axisTag: 500 if a.axisTag == 'wght' else a.defaultValue for a in font['fvar'].axes})
    for name, word in words.items():
        pair = word.split() if ' ' in word else tuple(word)
        (public / 'banner' / f'{name}.{lang}.svg').write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" color="#111" fill="#111">'
            f'<rect width="{W}" height="{H}" fill="#f5f5f5"/>'
            f'{letters(font, pair, tall, line)}'
            f'<svg x="{(W - BIRD) / 2:g}" y="{TOP}" width="{BIRD}" height="{BIRD * h / w:.0f}" viewBox="0 0 {w:g} {h:g}"><path fill="#f5f5f5" stroke="#f5f5f5" stroke-width="140" stroke-linejoin="round" d="{BODY}"/>{opened if name == "cute" else bird}</svg></svg>\n'
        )
