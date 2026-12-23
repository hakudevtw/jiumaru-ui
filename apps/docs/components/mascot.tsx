// Her drawing of the closed beak, cut out of mascot.svg (the rest is mascot-body.svg).
const BEAK =
  'M6785 10730c-27 -16 -60 -30 -72 -30c-12 0 -28 -8 -35 -18c-7 -10 -21 -23 -30 -28c-9 -5 -39 -44 -67 -86c-50 -75 -51 -79 -51 -151c0 -50 4 -78 13 -86c8 -6 22 -29 32 -51c10 -22 22 -40 26 -40c14 0 22 -70 11 -93c-25 -51 -17 -190 13 -227c7 -8 15 -27 19 -42c3 -15 15 -30 28 -34c13 -4 39 -17 58 -30c31 -21 52 -25 165 -30c71 -3 133 -8 137 -10c4 -3 24 5 45 16c21 11 47 20 59 20c56 0 247 194 219 222c-4 4 -5 92 -2 159c1 22 13 50 32 75c49 63 38 320 -16 382c-44 51 -73 71 -113 78c-23 3 -47 11 -55 17c-16 13 -249 18 -257 6c-3 -5 -14 -5 -24 1c-33 18 -84 10 -135 -20z M6934 10638c33 12 105 8 135 -8c8 -4 27 -3 43 2c24 8 33 7 51 -8c30 -26 82 -54 100 -54c25 0 30 -18 32 -117c2 -111 -23 -143 -131 -172c-88 -23 -358 -10 -389 19c-14 13 -42 26 -62 29c-40 7 -82 65 -62 86c5 5 9 20 9 33c0 42 78 142 111 142c6 0 27 13 45 30c30 26 37 28 60 18c19 -9 33 -9 58 0z M7230 10126c0 -132 -69 -207 -205 -224c-74 -9 -199 -2 -215 13c-9 8 -25 15 -36 15c-70 0 -87 175 -21 222c23 16 34 19 47 11c9 -6 63 -12 121 -13c192 -5 231 -2 248 14c36 36 61 21 61 -38z';

/** The home page mascot. The beak opens while the mouse is over it. */
export function Mascot() {
  const beak = <path d={BEAK} transform="translate(0 1734) scale(.1 -.1)" />;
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
