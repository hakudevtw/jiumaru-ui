// Her drawing of the closed beak and the brows, cut out of mascot.svg (the rest is mascot-body.svg).
const BEAK =
  'M6785 10730c-27 -16 -60 -30 -72 -30c-12 0 -28 -8 -35 -18c-7 -10 -21 -23 -30 -28c-9 -5 -39 -44 -67 -86c-50 -75 -51 -79 -51 -151c0 -50 4 -78 13 -86c8 -6 22 -29 32 -51c10 -22 22 -40 26 -40c14 0 22 -70 11 -93c-25 -51 -17 -190 13 -227c7 -8 15 -27 19 -42c3 -15 15 -30 28 -34c13 -4 39 -17 58 -30c31 -21 52 -25 165 -30c71 -3 133 -8 137 -10c4 -3 24 5 45 16c21 11 47 20 59 20c56 0 247 194 219 222c-4 4 -5 92 -2 159c1 22 13 50 32 75c49 63 38 320 -16 382c-44 51 -73 71 -113 78c-23 3 -47 11 -55 17c-16 13 -249 18 -257 6c-3 -5 -14 -5 -24 1c-33 18 -84 10 -135 -20z M6934 10638c33 12 105 8 135 -8c8 -4 27 -3 43 2c24 8 33 7 51 -8c30 -26 82 -54 100 -54c25 0 30 -18 32 -117c2 -111 -23 -143 -131 -172c-88 -23 -358 -10 -389 19c-14 13 -42 26 -62 29c-40 7 -82 65 -62 86c5 5 9 20 9 33c0 42 78 142 111 142c6 0 27 13 45 30c30 26 37 28 60 18c19 -9 33 -9 58 0z M7230 10126c0 -132 -69 -207 -205 -224c-74 -9 -199 -2 -215 13c-9 8 -25 15 -36 15c-70 0 -87 175 -21 222c23 16 34 19 47 11c9 -6 63 -12 121 -13c192 -5 231 -2 248 14c36 36 61 21 61 -38z';
const BROWS =
  'M5777 13123c-2 -2 -30 -8 -62 -14c-65 -12 -91 -29 -175 -110c-98 -96 -104 -159 -14 -159c44 0 113 45 114 74c1 35 102 96 159 96c10 0 61 -100 61 -120c0 -37 67 -110 101 -110c39 0 61 65 35 104c-9 14 -16 32 -16 39c0 8 -9 22 -20 32c-12 10 -20 31 -20 48c0 41 -60 98 -117 113c-24 6 -44 9 -46 7z M8134 13022c-101 -93 -129 -150 -127 -255c2 -82 4 -93 25 -109c65 -50 132 22 93 100c-11 22 -13 36 -6 49c6 10 17 35 26 55c10 21 26 40 36 43c11 4 27 17 35 31c9 13 20 24 24 24c15 0 60 -88 60 -117c0 -45 45 -103 80 -103c47 0 76 61 51 108c-6 9 -17 38 -26 64c-10 25 -28 57 -41 69c-13 12 -24 28 -24 34c0 30 -46 55 -101 55c-51 0 -57 -3 -105 -48z';

/** The home page mascot. The beak opens and the brows go up while the mouse is over the words on its belly. */
export function Mascot() {
  const traced = 'translate(0 1734) scale(.1 -.1)';
  const beak = <path d={BEAK} transform={traced} />;
  return (
    <div className="hero__mascot" aria-hidden="true">
      <svg viewBox="0 0 1339 1734" fill="currentColor">
        {/* both halves keep the line between them, so each stays closed when they part */}
        <clipPath id="beak-upper">
          <path d="M640 640h120v79H640z" />
        </clipPath>
        <clipPath id="beak-lower">
          <path d="M640 707h120v60H640z" />
        </clipPath>
        <g className="mascot__brows">
          <path d={BROWS} transform={traced} />
        </g>
        <path
          className="mascot__mouth"
          d="M662 697h72c4 14 6 24 5 34c0 12 -1 22 -4 33l-75 1c-2 -12 -4 -22 -3 -35c0 -12 2 -21 5 -33z"
        />
        <g className="mascot__upper">
          <g clipPath="url(#beak-upper)">{beak}</g>
        </g>
        <g className="mascot__lower">
          <g clipPath="url(#beak-lower)">{beak}</g>
        </g>
      </svg>
    </div>
  );
}
