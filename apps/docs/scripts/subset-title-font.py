"""Cut the Chinese title face down to the letters the docs' titles use.

    pip install fonttools brotli
    python apps/docs/scripts/subset-title-font.py ChenYuluoyan-2.0-Thin.ttf   # after a build

A title with a new letter still works: that letter comes from the whole face on the CDN.
The licence (OFL, next to the output) reserves the name, so the cut has another one.
"""
import pathlib, re, sys
from html.parser import HTMLParser
from fontTools import subset
from fontTools.ttLib import TTFont

docs = pathlib.Path(__file__).resolve().parent.parent
VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}


class Titles(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack, self.chars = [], set()

    def handle_starttag(self, tag, attrs):
        if tag in VOID:
            return
        inside = self.stack[-1][1] if self.stack else False
        title = tag in ('h1', 'h2')
        self.stack.append((tag, inside or title))

    def handle_endtag(self, tag):
        while self.stack and self.stack.pop()[0] != tag:
            pass

    def handle_data(self, data):
        if self.stack and self.stack[-1][1]:
            self.chars.update(data)


parser = Titles()
for page in (docs / '.next/server/app').rglob('*.html'):
    if page.relative_to(docs / '.next/server/app').parts[0].startswith('zh-Hant'):
        parser.feed(page.read_text())
# said on the way in from the home page, so on no built page
magic = re.search(r"magic: \[(.*?)\]", (docs / 'lib/i18n.ts').read_text(), re.S)[1]
parser.chars.update(c for c in magic if c not in "',")
chars = sorted({ord(c) for c in parser.chars if not c.isspace()} | set(range(0x20, 0x7F)))
assert len(chars) > 150, 'no titles found: build the docs first'

options = subset.Options(flavor='woff2', name_IDs=['*'], layout_features=['*'])
font = TTFont(sys.argv[1])
cutter = subset.Subsetter(options)
cutter.populate(unicodes=chars)
cutter.subset(font)
for record in font['name'].names:
    if record.nameID in (1, 3, 4, 16, 18, 21):
        record.string = 'Jiumaru Title'
    elif record.nameID in (6, 20):
        record.string = 'JiumaruTitle'
font.flavor = 'woff2'
out = docs / 'app/fonts/jiumaru-title.woff2'
font.save(out)

covered = sorted(c for c in chars if c in font.getBestCmap())
ranges = []
for c in covered:
    if ranges and c == ranges[-1][1] + 1:
        ranges[-1][1] = c
    else:
        ranges.append([c, c])
unicode_range = ', '.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in ranges)
(docs / 'app/title-font.css').write_text(f"""/* made by scripts/subset-title-font.py; declared after the whole face, so it wins for its letters */
@font-face {{
  font-family: 'ChenYuluoyan';
  font-display: swap;
  src: url('./fonts/jiumaru-title.woff2') format('woff2');
  unicode-range: {unicode_range};
}}
""")
print(len(chars), 'letters,', len(covered), 'in the face,', out.stat().st_size // 1024, 'KB')
