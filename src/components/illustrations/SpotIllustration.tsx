import type { Activity, FestivalPack, Pillar, StickerDef } from "@/data/types";

/**
 * Hand-inked stamp logo mark — crisp geometric paper-cut feel,
 * reminiscent of classic Indian children's book colophons.
 */
export function BrandLogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="10" fill="#1A221E" />
      <rect x="3" y="3" width="38" height="38" rx="8" stroke="#FAF6EE" strokeOpacity="0.25" strokeWidth="1" />
      {/* Sun kite diamond */}
      <path d="M22 7L32 17L22 27L12 17L22 7Z" fill="#E09A24" />
      <path d="M22 7L32 17L22 17L12 17L22 7Z" fill="#C8432D" />
      <line x1="22" y1="7" x2="22" y2="27" stroke="#FAF6EE" strokeWidth="1.5" />
      {/* Ground hill + smile arc */}
      <path d="M8 34C13 28 31 28 36 34V36C36 37.1 35.1 38 34 38H10C8.9 38 8 37.1 8 36V34Z" fill="#1F5C52" />
      <circle cx="22" cy="34" r="2.2" fill="#FAF6EE" />
    </svg>
  );
}

/**
 * Editorial ink-and-paper hero emblem (small crisp stamp, paired with a real
 * interactive Daily Slip preview collage on the Home spread — zero SaaS blobs).
 */
export function HeroCraftBadge() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-24 w-24 sm:h-28 sm:w-28"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="56" fill="#E09A24" stroke="#1A221E" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="46" stroke="#1A221E" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Marigold petals */}
      <path d="M60 20L66 36L82 32L73 46L88 54L73 62L82 76L66 72L60 88L54 72L38 76L47 62L32 54L47 46L38 32L54 36L60 20Z" fill="#C8432D" stroke="#1A221E" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="60" cy="54" r="14" fill="#FAF6EE" stroke="#1A221E" strokeWidth="1.8" />
      <text x="60" y="59" textAnchor="middle" fill="#1A221E" fontSize="13" fontWeight="800" fontFamily="serif">
        अ • A
      </text>
    </svg>
  );
}

export function ActivitySpotArt({
  kind,
  pillar,
}: {
  kind: Activity["illustrationKey"];
  pillar: Pillar;
}) {
  // Hand-printed editorial spot palettes with crisp ink outlines
  const palette: Record<Pillar, { bg: string; a: string; b: string; c: string }> = {
    play: { bg: "#F9E8E3", a: "#C8432D", b: "#E09A24", c: "#1A221E" },
    learn: { bg: "#E4EFE9", a: "#1F5C52", b: "#E09A24", c: "#1A221E" },
    create: { bg: "#FBF0D9", a: "#E09A24", b: "#C8432D", c: "#1F4A5C" },
    explore: { bg: "#E4EDF1", a: "#1F4A5C", b: "#C8432D", c: "#E09A24" },
  };
  const p = palette[pillar];

  return (
    <svg
      viewBox="0 0 180 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="180" height="104" fill={p.bg} />
      {/* Subtle print registration lines */}
      <line x1="0" y1="88" x2="180" y2="88" stroke="#1A221E" strokeOpacity="0.1" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="158" cy="18" r="22" stroke="#1A221E" strokeOpacity="0.08" strokeWidth="1.2" />
      <circle cx="20" cy="84" r="24" fill={p.b} opacity="0.14" />

      {kind === "drums" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <rect x="44" y="48" width="40" height="32" rx="6" fill={p.a} />
          <rect x="39" y="42" width="50" height="10" rx="4" fill={p.b} />
          <rect x="94" y="38" width="44" height="42" rx="7" fill="#FAF6EE" />
          <rect x="89" y="32" width="54" height="10" rx="4" fill={p.b} />
          <line x1="56" y1="20" x2="72" y2="40" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="55" cy="19" r="3" fill={p.b} />
          <line x1="128" y1="14" x2="112" y2="30" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="129" cy="13" r="3" fill={p.a} />
        </g>
      )}
      {kind === "sorting" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M32 58C32 76 46 82 60 82C74 82 88 76 88 58H32Z" fill={p.a} />
          <path d="M92 58C92 76 106 82 120 82C134 82 148 76 148 58H92Z" fill={p.b} />
          <circle cx="52" cy="48" r="6" fill={p.b} />
          <circle cx="68" cy="44" r="6" fill="#FAF6EE" />
          <circle cx="112" cy="48" r="6" fill={p.a} />
          <circle cx="128" cy="44" r="6" fill="#FAF6EE" />
          <circle cx="90" cy="26" r="7" fill={p.a} />
        </g>
      )}
      {kind === "origami" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M90 12L126 48L90 86L54 48L90 12Z" fill={p.a} />
          <path d="M90 12L126 48L90 50L54 48L90 12Z" fill={p.b} />
          <line x1="90" y1="12" x2="90" y2="86" />
          <line x1="54" y1="48" x2="126" y2="48" />
          <path d="M90 86C80 94 100 96 92 102" fill="none" strokeDasharray="3 3" />
        </g>
      )}
      {kind === "tent" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M36 84L90 18L144 84H36Z" fill={p.a} />
          <path d="M72 84L90 48L108 84H72Z" fill="#FAF6EE" />
          <path d="M90 18L78 8M90 18L102 8" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="90" cy="18" r="5" fill={p.b} />
        </g>
      )}
      {kind === "bazaar" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <rect x="44" y="52" width="90" height="30" rx="6" fill={p.a} />
          <line x1="54" y1="62" x2="124" y2="62" strokeOpacity="0.4" />
          <circle cx="68" cy="42" r="11" fill={p.b} />
          <circle cx="92" cy="36" r="12" fill="#C8432D" />
          <circle cx="114" cy="42" r="10" fill="#1F5C52" />
          <circle cx="144" cy="26" r="12" fill="#FAF6EE" />
          <text x="144" y="30" textAnchor="middle" fill="#1A221E" fontSize="11" fontWeight="800" stroke="none">₹5</text>
        </g>
      )}
      {kind === "shadow" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="48" cy="28" r="13" fill={p.b} />
          <rect x="82" y="42" width="24" height="40" rx="5" fill={p.a} />
          <path d="M106 82L152 54L138 82H106Z" fill="#1A221E" opacity="0.2" stroke="none" />
        </g>
      )}
      {kind === "leaf-art" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M54 78C46 44 68 20 108 20C108 60 88 82 54 78Z" fill="#1F5C52" />
          <path d="M54 78L98 30" stroke="#FAF6EE" strokeWidth="2" strokeLinecap="round" />
          <circle cx="126" cy="64" r="14" fill={p.b} />
          <circle cx="126" cy="64" r="4" fill={p.a} />
        </g>
      )}
      {kind === "caps" && (
        <g stroke="#1A221E" strokeWidth="2">
          <rect x="60" y="20" width="60" height="60" rx="8" fill="#FAF6EE" />
          <line x1="90" y1="20" x2="90" y2="80" strokeOpacity="0.25" />
          <line x1="60" y1="50" x2="120" y2="50" strokeOpacity="0.25" />
          <circle cx="75" cy="35" r="7.5" fill={p.a} />
          <circle cx="105" cy="65" r="7.5" fill={p.a} />
          <circle cx="105" cy="35" r="7.5" fill={p.b} />
          <circle cx="75" cy="65" r="7.5" fill={p.b} />
        </g>
      )}
      {kind === "spice" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="90" cy="52" r="32" fill="#FAF6EE" />
          <circle cx="90" cy="37" r="9" fill="#E09A24" />
          <circle cx="76" cy="58" r="9" fill="#1F5C52" />
          <circle cx="104" cy="58" r="9" fill="#C8432D" />
        </g>
      )}
      {kind === "rangoli" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="90" cy="52" r="30" fill={p.b} opacity="0.28" strokeDasharray="4 4" />
          <circle cx="90" cy="24" r="8" fill={p.a} />
          <circle cx="90" cy="80" r="8" fill={p.a} />
          <circle cx="62" cy="52" r="8" fill={p.a} />
          <circle cx="118" cy="52" r="8" fill={p.a} />
          <circle cx="90" cy="52" r="11" fill="#FAF6EE" />
          <circle cx="90" cy="52" r="4" fill={p.b} />
        </g>
      )}
      {kind === "obstacle" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <rect x="30" y="60" width="34" height="20" rx="6" fill={p.a} />
          <rect x="73" y="48" width="34" height="20" rx="6" fill={p.b} />
          <rect x="116" y="60" width="34" height="20" rx="6" fill="#1F5C52" />
          <path d="M48 56C60 28 78 28 90 44" strokeDasharray="4 4" fill="none" />
        </g>
      )}
      {kind === "treasure" && (
        <g stroke="#1A221E" strokeWidth="2">
          <rect x="40" y="30" width="100" height="48" rx="6" fill="#FAF6EE" strokeDasharray="5 4" />
          <path d="M56 60C74 42 96 72 118 46" stroke={p.a} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="56" cy="60" r="5" fill={p.b} />
          <path d="M122 40L124 46L130 48L124 50L122 56L120 50L114 48L120 46L122 40Z" fill={p.a} stroke="none" />
        </g>
      )}
      {kind === "water" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M42 48C42 74 62 84 90 84C118 84 138 74 138 48H42Z" fill="#1F4A5C" />
          <path d="M44 54C60 46 76 60 92 52C108 44 122 58 136 52" stroke="#FAF6EE" strokeWidth="2.5" fill="none" />
          <circle cx="78" cy="36" r="7" fill={p.b} />
          <circle cx="106" cy="44" r="6" fill={p.a} />
        </g>
      )}
      {kind === "story" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <rect x="46" y="22" width="44" height="58" rx="4" fill="#FAF6EE" />
          <rect x="90" y="22" width="44" height="58" rx="4" fill="#FAF6EE" />
          <line x1="54" y1="38" x2="82" y2="38" stroke={p.a} strokeWidth="3" strokeLinecap="round" />
          <line x1="54" y1="50" x2="78" y2="50" stroke={p.b} strokeWidth="3" strokeLinecap="round" />
          <circle cx="112" cy="50" r="10" fill={p.a} />
        </g>
      )}
      {kind === "dance" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="90" cy="28" r="10" fill={p.a} />
          <path d="M90 38V62M90 46L64 34M90 46L116 34M90 62L74 82M90 62L108 80" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="52" cy="26" r="5" fill={p.b} />
          <circle cx="128" cy="28" r="6" fill={p.b} />
        </g>
      )}
      {kind === "balance" && (
        <g stroke="#1A221E" strokeWidth="2">
          <line x1="32" y1="80" x2="148" y2="80" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="64" y="28" width="52" height="10" rx="3" fill={p.b} />
          <circle cx="90" cy="54" r="10" fill={p.a} />
        </g>
      )}
      {kind === "cloud" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M50 66C40 66 36 54 46 48C48 32 70 28 80 38C92 26 116 32 118 48C130 50 130 66 116 66H50Z" fill="#FAF6EE" />
          <circle cx="130" cy="30" r="11" fill={p.b} />
        </g>
      )}
      {kind === "puppet" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M50 76V34L70 54L90 26L110 54L130 34V76H50Z" fill={p.b} />
          <circle cx="90" cy="58" r="7" fill={p.a} />
        </g>
      )}
      {kind === "rhythm" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="44" cy="52" r="12" fill={p.a} />
          <rect x="70" y="40" width="24" height="24" rx="4" fill={p.b} />
          <circle cx="116" cy="52" r="12" fill={p.a} />
          <rect x="140" y="40" width="24" height="24" rx="4" fill="#FAF6EE" strokeDasharray="3 3" />
        </g>
      )}
      {kind === "plant" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <rect x="68" y="58" width="44" height="24" rx="5" fill={p.a} />
          <path d="M90 58V34" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 42C72 42 66 26 90 24C114 26 108 42 90 42Z" fill="#1F5C52" />
        </g>
      )}
    </svg>
  );
}

export function FestivalGlyph({ kind }: { kind: FestivalPack["illustration"] }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-11 w-11" aria-hidden="true">
      {kind === "diya" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M32 9C39 20 40 28 32 32C24 28 25 20 32 9Z" fill="#E09A24" />
          <path d="M12 36H52C50 49 42 54 32 54C22 54 14 49 12 36Z" fill="#C8432D" />
        </g>
      )}
      {kind === "colors" && (
        <g stroke="#1A221E" strokeWidth="2">
          <circle cx="24" cy="26" r="13" fill="#C8432D" />
          <circle cx="40" cy="26" r="13" fill="#E09A24" />
          <circle cx="32" cy="40" r="13" fill="#6D3B5E" />
        </g>
      )}
      {kind === "rakhi" && (
        <g stroke="#1A221E" strokeWidth="2">
          <line x1="6" y1="32" x2="58" y2="32" stroke="#C8432D" strokeWidth="6" strokeLinecap="round" />
          <circle cx="32" cy="32" r="14" fill="#E09A24" />
          <circle cx="32" cy="32" r="6" fill="#6D3B5E" />
        </g>
      )}
      {kind === "tricolor" && (
        <g stroke="#1A221E" strokeWidth="1.8">
          <rect x="12" y="14" width="40" height="11" rx="2" fill="#E09A24" />
          <rect x="12" y="25" width="40" height="11" fill="#FAF6EE" />
          <rect x="12" y="36" width="40" height="11" rx="2" fill="#1F5C52" />
          <circle cx="32" cy="30.5" r="3.5" fill="#1F4A5C" stroke="none" />
        </g>
      )}
      {kind === "kite" && (
        <g stroke="#1A221E" strokeWidth="2" strokeLinejoin="round">
          <path d="M32 8L52 28L32 52L12 28L32 8Z" fill="#1F4A5C" />
          <path d="M32 8L52 28L32 30L12 28L32 8Z" fill="#E09A24" />
          <line x1="32" y1="8" x2="32" y2="52" stroke="#FAF6EE" strokeWidth="1.5" />
          <line x1="12" y1="28" x2="52" y2="28" stroke="#FAF6EE" strokeWidth="1.5" />
        </g>
      )}
      {kind === "flute" && (
        <g stroke="#1A221E" strokeWidth="1.8">
          <rect x="10" y="28" width="44" height="9" rx="4.5" transform="rotate(-18 10 28)" fill="#E09A24" />
          <circle cx="24" cy="28" r="2" fill="#1A221E" stroke="none" />
          <circle cx="32" cy="25.5" r="2" fill="#1A221E" stroke="none" />
          <circle cx="40" cy="23" r="2" fill="#1A221E" stroke="none" />
          <path d="M44 42C44 50 54 54 56 44C58 34 44 34 44 42Z" fill="#1F5C52" />
          <circle cx="50" cy="43" r="2.8" fill="#6D3B5E" stroke="none" />
        </g>
      )}
    </svg>
  );
}

export function StickerBadgeArt({
  sticker,
  unlocked,
}: {
  sticker: StickerDef;
  unlocked: boolean;
}) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className="h-14 w-14 mx-auto" aria-hidden="true">
      <circle
        cx="32"
        cy="32"
        r="27"
        fill={unlocked ? sticker.color : "#E4DAC6"}
        opacity={unlocked ? 0.2 : 0.7}
      />
      <circle
        cx="32"
        cy="32"
        r="23"
        stroke={unlocked ? "#1A221E" : "#ABA08B"}
        strokeWidth="2"
        strokeDasharray={unlocked ? undefined : "4 4"}
      />
      <path
        d="M32 18L36.2 26.5L45.5 27.8L38.7 34.4L40.3 43.7L32 39.3L23.7 43.7L25.3 34.4L18.5 27.8L27.8 26.5L32 18Z"
        fill={unlocked ? sticker.color : "#C8BCA6"}
        stroke={unlocked ? "#1A221E" : "none"}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
