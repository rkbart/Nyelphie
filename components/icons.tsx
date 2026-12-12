import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

const base = ({ size = 20, ...props }: IconProps) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const ArrowRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 12h15" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

export const Bag = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 8h14l-1 12H6L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const Menu = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Plus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Minus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 12h14" />
  </svg>
);

export const Trash = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
  </svg>
);

export const Check = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m5 12 5 5L20 7" />
  </svg>
);

export const Star = ({ filled = true, ...p }: IconProps & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"} strokeWidth={1.2}>
    <path d="m12 3 2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8L12 3Z" />
  </svg>
);

export const ChevronDown = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Mail = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="1" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const Phone = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 3h3l1.5 5-2 1.5a12 12 0 0 0 6 6L16 13.5 21 15v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z" />
  </svg>
);

export const Pin = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const Clock = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const Instagram = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
  </svg>
);

export const Facebook = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14 21v-8h3l.5-3H14V8.2c0-.9.3-1.7 1.8-1.7H18V3.8c-.4 0-1.5-.1-2.7-.1-2.7 0-4.3 1.6-4.3 4.5V10H8v3h3v8h3Z" />
  </svg>
);

export const TikTok = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14 3v11.5a3.5 3.5 0 1 1-3-3.5" />
    <path d="M14 6c1 1.8 2.4 2.6 4.5 2.8" />
  </svg>
);

export const Search = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-4-4" />
  </svg>
);

export const Sliders = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 6h16M4 12h16M4 18h16" />
    <circle cx="9" cy="6" r="1.7" fill="currentColor" />
    <circle cx="15" cy="12" r="1.7" fill="currentColor" />
    <circle cx="8" cy="18" r="1.7" fill="currentColor" />
  </svg>
);

export const Wheat = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 21V8" />
    <path d="M12 8c0-2 1.2-3.8 3-4.5.6 2-.2 4.2-3 4.5ZM12 8C12 6 10.8 4.2 9 3.5 8.4 5.5 9.2 7.7 12 8Z" />
    <path d="M12 13c0-2 1.2-3.8 3-4.5.6 2-.2 4.2-3 4.5ZM12 13c0-2-1.2-3.8-3-4.5-.6 2 .2 4.2 3 4.5Z" />
    <path d="M12 18c0-2 1.2-3.8 3-4.5.6 2-.2 4.2-3 4.5ZM12 18c0-2-1.2-3.8-3-4.5-.6 2 .2 4.2 3 4.5Z" />
  </svg>
);

export const Paw = (p: IconProps) => (
  <svg {...base(p)} fill="currentColor" stroke="none">
    <ellipse cx="12" cy="16" rx="4.6" ry="3.9" />
    <ellipse cx="6.5" cy="10.6" rx="1.9" ry="2.6" transform="rotate(-18 6.5 10.6)" />
    <ellipse cx="10" cy="7.6" rx="1.9" ry="2.7" transform="rotate(-6 10 7.6)" />
    <ellipse cx="14" cy="7.6" rx="1.9" ry="2.7" transform="rotate(6 14 7.6)" />
    <ellipse cx="17.5" cy="10.6" rx="1.9" ry="2.6" transform="rotate(18 17.5 10.6)" />
  </svg>
);

export const Dog = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 11 6 5l4 3h4l4-3 2 6v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-6Z" />
    <circle cx="9.5" cy="13" r=".8" fill="currentColor" />
    <circle cx="14.5" cy="13" r=".8" fill="currentColor" />
    <path d="M10 17c1.2 1 2.8 1 4 0" />
  </svg>
);

export const Cat = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5 9 6 4l4 3h4l4-3 1 5v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V9Z" />
    <circle cx="9.5" cy="12" r=".8" fill="currentColor" />
    <circle cx="14.5" cy="12" r=".8" fill="currentColor" />
    <path d="M11 15.5h2M10.2 17c1.1.7 2.5.7 3.6 0" />
  </svg>
);

export const Scissors = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="6" cy="7" r="2.5" />
    <circle cx="6" cy="17" r="2.5" />
    <path d="M8 8.5 20 18M8 15.5 20 6" />
  </svg>
);

export const Truck = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17.5" cy="18" r="1.8" />
  </svg>
);

export const Leaf = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 4c-8 0-14 4-14 11a5 5 0 0 0 5 5c7 0 9-8 9-16Z" />
    <path d="M4 21c2-6 6-9 11-11" />
  </svg>
);

export const Heart = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 20s-7-4.4-7-9.4A4.1 4.1 0 0 1 12 7a4.1 4.1 0 0 1 7 3.6C19 15.6 12 20 12 20Z" />
  </svg>
);

export const Sparkle = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3c.6 4.8 2.2 6.4 7 7-4.8.6-6.4 2.2-7 7-.6-4.8-2.2-6.4-7-7 4.8-.6 6.4-2.2 7-7Z" />
    <path d="M18.5 16.5c.3 2.1 1 2.8 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.2 2.7-.9 3-3Z" />
  </svg>
);

export const Refresh = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 8a8 8 0 0 0-14-1L4 10M4 4v6h6M4 16a8 8 0 0 0 14 1l2-3M20 20v-6h-6" />
  </svg>
);

export const Book = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5V5.5Z" />
    <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5" />
    <path d="M9 8h7M9 11h5" />
  </svg>
);
