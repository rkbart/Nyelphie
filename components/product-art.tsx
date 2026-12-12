import type { SVGProps } from "react";

const C = {
  cream: "#FFF7E9",
  kraft: "#D9B78B",
  kraftDark: "#C19E70",
  sage: "#93B29A",
  sageDark: "#5D846C",
  pine: "#1F4A3C",
  coral: "#E26A50",
  coralSoft: "#F3B7A7",
  amber: "#C98A3E",
  ink: "#24352C",
  line: "#D8C6A8",
  sun: "#F2C14E",
};

// Background tint per product, so neighbouring cards in a grid don't read as copies.
const tint: Record<string, string> = {
  "dog-food": "#F1E8D9",
  "puppy-food": "#F6EBCB",
  "cat-food": "#E6EEE5",
  "cat-kibble": "#F4E1D9",
  "dog-treats": "#ECE4F0",
  "training-bites": "#F1E8D9",
  "dental-chews": "#E3ECEE",
  "rope-toy": "#F6EBCB",
  "cat-wand": "#E6EEE5",
  leash: "#F4E1D9",
  "pet-bed": "#ECE4F0",
  "slow-bowl": "#F1E8D9",
  shampoo: "#E3ECEE",
  litter: "#E6EEE5",
  carrier: "#F6EBCB",
};

function Bag({
  body = C.kraft,
  label = C.sage,
  label2 = C.cream,
}: {
  body?: string;
  label?: string;
  label2?: string;
}) {
  return (
    <g>
      <rect x="118" y="104" width="164" height="214" rx="10" fill={body} />
      <path d="M118 122h164" stroke={C.ink} strokeOpacity=".14" strokeWidth="2" />
      <path d="M138 104v214M262 104v214" stroke={C.ink} strokeOpacity=".08" strokeWidth="8" />
      <rect x="144" y="158" width="112" height="118" rx="6" fill={label} />
      <circle cx="200" cy="192" r="17" fill={label2} fillOpacity=".9" />
      <path
        d="M200 204c-6-5-10-8-10-12a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-4 7-10 12Z"
        fill={C.pine}
        fillOpacity=".75"
      />
      <rect x="164" y="220" width="72" height="4" rx="2" fill={C.pine} fillOpacity=".4" />
      <rect x="164" y="230" width="48" height="4" rx="2" fill={C.pine} fillOpacity=".25" />
      <rect x="164" y="248" width="72" height="14" rx="4" fill={C.pine} fillOpacity=".12" />
    </g>
  );
}

function Pouch({
  body = C.kraft,
  label = C.sage,
  zipper = C.kraftDark,
}: {
  body?: string;
  label?: string;
  zipper?: string;
}) {
  return (
    <g>
      <path d="M140 108h120l14 30v168a10 10 0 0 1-10 10H136a10 10 0 0 1-10-10V138l14-30Z" fill={body} />
      <path d="M132 138h136" stroke={zipper} strokeWidth="8" strokeLinecap="round" />
      <path d="M148 138v-16h104v16" stroke={zipper} strokeWidth="4" fill="none" />
      <rect x="150" y="170" width="100" height="104" rx="6" fill={label} />
      <circle cx="200" cy="204" r="15" fill={C.cream} fillOpacity=".92" />
      <path
        d="M200 215c-6-5-9-8-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-3 6-9 11Z"
        fill={C.pine}
        fillOpacity=".7"
      />
      <rect x="168" y="230" width="64" height="4" rx="2" fill={C.pine} fillOpacity=".38" />
      <rect x="168" y="240" width="42" height="4" rx="2" fill={C.pine} fillOpacity=".22" />
    </g>
  );
}

function Can({ color = C.coralSoft }: { color?: string }) {
  return (
    <g>
      <rect x="150" y="122" width="100" height="22" rx="8" fill={C.ink} fillOpacity=".2" />
      <rect x="146" y="136" width="108" height="38" fill={C.cream} />
      <rect x="146" y="174" width="108" height="120" fill={color} />
      <ellipse cx="200" cy="294" rx="54" ry="12" fill={C.ink} fillOpacity=".18" />
      <ellipse cx="200" cy="136" rx="54" ry="11" fill="#F6EFE2" />
      <rect x="162" y="196" width="76" height="49" rx="5" fill={C.cream} />
      <path d="M188 220c8-14 16-14 24 0-8 8-16 8-24 0Z" fill={C.sageDark} fillOpacity=".75" />
      <rect x="174" y="256" width="52" height="4" rx="2" fill={C.cream} fillOpacity=".8" />
      <rect x="174" y="266" width="34" height="4" rx="2" fill={C.cream} fillOpacity=".55" />
    </g>
  );
}

function Box({ body = C.kraft, label = C.coral }: { body?: string; label?: string }) {
  return (
    <g>
      <path d="M126 158h148v150a8 8 0 0 1-8 8H134a8 8 0 0 1-8-8V158Z" fill={body} />
      <path d="M126 158l16-24h116l16 24H126Z" fill={C.kraftDark} />
      <rect x="150" y="186" width="100" height="86" rx="5" fill={label} />
      <circle cx="200" cy="216" r="14" fill={C.cream} fillOpacity=".92" />
      <path d="M193 216h14M200 209v14" stroke={C.pine} strokeWidth="3" strokeLinecap="round" />
      <rect x="168" y="238" width="64" height="4" rx="2" fill={C.cream} fillOpacity=".75" />
      <rect x="168" y="248" width="40" height="4" rx="2" fill={C.cream} fillOpacity=".5" />
      <rect x="160" y="282" width="80" height="8" rx="4" fill={C.ink} fillOpacity=".1" />
    </g>
  );
}

function RopeToy() {
  return (
    <g>
      <path
        d="M214 170c40 6 62 34 56 64-7 36-50 52-86 36-34-15-46-52-27-79 12-18 34-26 57-21Z"
        fill="none"
        stroke={C.kraft}
        strokeWidth="22"
        strokeLinecap="round"
      />
      <path
        d="M214 170c40 6 62 34 56 64-7 36-50 52-86 36-34-15-46-52-27-79 12-18 34-26 57-21Z"
        fill="none"
        stroke={C.kraftDark}
        strokeWidth="3"
        strokeDasharray="7 9"
      />
      <rect x="198" y="126" width="64" height="52" rx="16" fill={C.sageDark} transform="rotate(-12 230 152)" />
      <rect x="214" y="140" width="30" height="24" rx="8" fill={C.cream} fillOpacity=".3" transform="rotate(-12 229 152)" />
      <path d="M132 260l-26 22M146 282l-24 18" stroke={C.kraftDark} strokeWidth="7" strokeLinecap="round" />
    </g>
  );
}

function Wand() {
  return (
    <g>
      <path d="M136 292 236 158" stroke={C.kraftDark} strokeWidth="12" strokeLinecap="round" />
      <path d="M236 158c22-20 44-24 64-18" stroke={C.ink} strokeOpacity=".35" strokeWidth="3" fill="none" />
      <path
        d="M300 140c-12 4-20 14-18 26 12 2 22-4 28-14 4-8-2-14-10-12Z"
        fill={C.sage}
      />
      <path d="M276 128c6 10 6 22 0 32M286 122c6 12 6 26 0 38" stroke={C.sageDark} strokeWidth="3" strokeLinecap="round" />
      <path d="M296 160c8 6 14 14 16 22" stroke={C.coral} strokeWidth="3" strokeLinecap="round" />
      <circle cx="236" cy="158" r="9" fill={C.coral} />
      <circle cx="312" cy="184" r="4" fill={C.coral} />
    </g>
  );
}

function Leash() {
  return (
    <g>
      <circle cx="200" cy="212" r="72" fill="none" stroke={C.coral} strokeWidth="18" />
      <circle cx="200" cy="212" r="72" fill="none" stroke={C.cream} strokeOpacity=".35" strokeWidth="3" strokeDasharray="2 10" />
      <path
        d="M256 148c26 4 42 20 44 44"
        fill="none"
        stroke={C.ink}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <rect x="288" y="188" width="34" height="52" rx="12" fill={C.amber} />
      <rect x="298" y="196" width="12" height="36" rx="6" fill={C.cream} fillOpacity=".55" />
      <circle cx="305" cy="180" r="8" fill={C.amber} />
      <path d="M200 140v-28" stroke={C.coral} strokeWidth="18" />
      <rect x="184" y="88" width="32" height="26" rx="8" fill={C.sageDark} />
    </g>
  );
}

function Bed() {
  return (
    <g>
      <ellipse cx="200" cy="238" rx="120" ry="82" fill={C.kraftDark} fillOpacity=".25" />
      <ellipse cx="200" cy="228" rx="120" ry="82" fill={C.cream} />
      <ellipse cx="200" cy="224" rx="120" ry="82" fill="none" stroke={C.line} strokeWidth="2" />
      <ellipse cx="200" cy="228" rx="78" ry="51" fill={C.coralSoft} fillOpacity=".55" />
      <ellipse cx="200" cy="232" rx="78" ry="51" fill="none" stroke={C.line} strokeDasharray="3 7" />
      <ellipse cx="200" cy="232" rx="48" ry="30" fill={C.cream} fillOpacity=".8" />
      <path
        d="M200 252c-11-9-18-14-18-22a9 9 0 0 1 18-2 9 9 0 0 1 18 2c0 8-7 13-18 22Z"
        fill={C.sage}
      />
    </g>
  );
}

function Bowl() {
  return (
    <g>
      <ellipse cx="200" cy="278" rx="106" ry="22" fill={C.ink} fillOpacity=".12" />
      <ellipse cx="200" cy="224" rx="106" ry="56" fill={C.sageDark} />
      <ellipse cx="200" cy="216" rx="98" ry="49" fill={C.cream} />
      <ellipse cx="200" cy="216" rx="80" ry="38" fill={C.sage} />
      <ellipse cx="200" cy="214" rx="30" ry="14" fill={C.sageDark} fillOpacity=".45" />
      <path d="M200 200v28M186 208v12M214 208v12" stroke={C.cream} strokeWidth="4" strokeLinecap="round" strokeOpacity=".65" />
      <path d="M94 228c0 26 48 48 106 48s106-22 106-48" fill="none" stroke={C.sageDark} strokeWidth="4" strokeOpacity=".4" />
    </g>
  );
}

function Bottle() {
  return (
    <g>
      <rect x="168" y="112" width="64" height="22" rx="6" fill={C.amber} />
      <rect x="182" y="96" width="36" height="20" rx="5" fill={C.kraftDark} />
      <path d="M162 134h76v156a10 10 0 0 1-10 10h-56a10 10 0 0 1-10-10V134Z" fill={C.amber} fillOpacity=".92" />
      <rect x="170" y="180" width="60" height="82" rx="5" fill={C.cream} />
      <circle cx="200" cy="204" r="11" fill={C.sage} />
      <path
        d="M200 212c-5-4-8-6-8-9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 3-3 5-8 9Z"
        fill={C.pine}
        fillOpacity=".7"
      />
      <rect x="182" y="226" width="36" height="4" rx="2" fill={C.pine} fillOpacity=".35" />
      <rect x="182" y="236" width="24" height="4" rx="2" fill={C.pine} fillOpacity=".2" />
      <rect x="176" y="300" width="48" height="10" rx="5" fill={C.cream} fillOpacity=".2" />
    </g>
  );
}

function Litter() {
  return (
    <g>
      <path d="M132 132h136l10 178a10 10 0 0 1-10 10H132a10 10 0 0 1-10-10l10-178Z" fill={C.kraft} />
      <path d="M122 132h156" stroke={C.kraftDark} strokeWidth="10" strokeLinecap="round" />
      <rect x="150" y="168" width="100" height="104" rx="6" fill={C.sage} />
      <circle cx="200" cy="198" r="13" fill={C.cream} fillOpacity=".9" />
      <path
        d="M200 208c-5-4-9-7-9-10a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3-4 6-9 10Z"
        fill={C.pine}
        fillOpacity=".7"
      />
      <path d="M176 224c6 5 12 5 18 0s12-5 18 0" stroke={C.cream} strokeOpacity=".6" strokeWidth="3" fill="none" />
      <path d="M176 236c6 5 12 5 18 0s12-5 18 0" stroke={C.cream} strokeOpacity=".4" strokeWidth="3" fill="none" />
      <rect x="272" y="266" width="12" height="58" rx="6" fill={C.kraftDark} />
      <path d="M266 266h24l-6 16h-12l-6-16Z" fill={C.kraftDark} />
    </g>
  );
}

function Carrier() {
  return (
    <g>
      <path d="M136 186h128v110a12 12 0 0 1-12 12H148a12 12 0 0 1-12-12V186Z" fill={C.kraft} />
      <path d="M136 186h128v14H136z" fill={C.kraftDark} />
      <path d="M168 186v-18a32 32 0 0 1 64 0v18" fill="none" stroke={C.kraftDark} strokeWidth="10" />
      <circle cx="200" cy="246" r="34" fill={C.pine} fillOpacity=".18" />
      <circle cx="200" cy="246" r="34" fill="none" stroke={C.cream} strokeOpacity=".45" strokeWidth="3" strokeDasharray="4 6" />
      <path d="M182 258c6-14 12-22 18-22s12 8 18 22" fill="none" stroke={C.pine} strokeOpacity=".5" strokeWidth="4" />
      <path d="M126 230v46M274 230v46" stroke={C.coral} strokeWidth="10" strokeLinecap="round" />
      <rect x="120" y="222" width="160" height="14" rx="7" fill={C.coral} fillOpacity=".35" />
    </g>
  );
}

const art: Record<string, () => React.ReactNode> = {
  "dog-food": () => <Bag />,
  "puppy-food": () => <Bag body={C.sun} label={C.cream} label2={C.coralSoft} />,
  "cat-food": () => (
    <g>
      <Can color={C.coralSoft} />
      <g transform="translate(64 44)">
        <Can color={C.sage} />
      </g>
    </g>
  ),
  "cat-kibble": () => <Bag body={C.sageDark} label={C.coralSoft} label2={C.cream} />,
  "dog-treats": () => <Pouch />,
  "training-bites": () => <Box />,
  "dental-chews": () => <Pouch body={C.sage} label={C.cream} zipper={C.sageDark} />,
  "rope-toy": () => <RopeToy />,
  "cat-wand": () => <Wand />,
  leash: () => <Leash />,
  "pet-bed": () => <Bed />,
  "slow-bowl": () => <Bowl />,
  shampoo: () => <Bottle />,
  litter: () => <Litter />,
  carrier: () => <Carrier />,
};

export function ProductArt({
  art: key,
  name,
  className,
  ...props
}: { art: string; name: string; className?: string } & SVGProps<SVGSVGElement>) {
  const render = art[key] ?? art["dog-food"];
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label={`${name} — product illustration`}
      className={className}
      {...props}
    >
      <rect width="400" height="400" fill={tint[key] ?? tint["dog-food"]} />
      <circle cx="316" cy="88" r="64" fill={C.sage} fillOpacity=".18" />
      <circle cx="84" cy="322" r="52" fill={C.coral} fillOpacity=".1" />
      <ellipse cx="200" cy="330" rx="116" ry="18" fill={C.pine} fillOpacity=".08" />
      <path d="M52 96c24-18 48-18 72 0" stroke={C.sageDark} strokeOpacity=".22" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M44 110c18-12 36-12 54 0" stroke={C.sageDark} strokeOpacity=".14" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g transform="translate(200 200) scale(1.08) translate(-200 -200)">{render()}</g>
      <text
        x="200"
        y="374"
        textAnchor="middle"
        fontFamily="var(--font-sans), sans-serif"
        fontSize="9"
        letterSpacing="3.4"
        fill={C.pine}
        fillOpacity=".45"
      >
        NYELPHIE
      </text>
    </svg>
  );
}
