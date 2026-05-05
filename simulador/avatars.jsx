// Avatares geométricos originais — gradiente único por personagem + glifo
// Cada arquétipo desenha uma marca abstrata diferente

function CharAvatar({ char, size = 56, ring = false, dim = false }) {
  const id = `g-${char.id}`;
  const id2 = `g2-${char.id}`;
  const h = char.hue;
  const c1 = `oklch(0.62 0.13 ${h})`;
  const c2 = `oklch(0.32 0.09 ${(h + 30) % 360})`;
  const stroke = `oklch(0.85 0.05 ${h})`;

  const Mark = () => {
    switch (char.archetype) {
      case "investigator":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <circle cx="36" cy="20" r="9" />
            <line x1="42" y1="26" x2="50" y2="34" />
          </g>
        );
      case "soldier":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <path d="M14 14 L24 14 L19 22 Z" />
            <line x1="19" y1="22" x2="19" y2="44" />
          </g>
        );
      case "engineer":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <rect x="32" y="32" width="16" height="16" rx="2" />
            <line x1="40" y1="28" x2="40" y2="32" />
            <line x1="40" y1="48" x2="40" y2="52" />
          </g>
        );
      case "scholar":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <path d="M10 44 L30 38 L50 44" />
            <path d="M10 44 L10 50 L30 44 L50 50 L50 44" />
          </g>
        );
      case "diplomat":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.5">
            <circle cx="30" cy="30" r="16" />
            <circle cx="30" cy="30" r="10" />
          </g>
        );
      case "journalist":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <rect x="14" y="14" width="14" height="10" rx="1" />
            <line x1="32" y1="16" x2="48" y2="16" />
            <line x1="32" y1="20" x2="44" y2="20" />
            <line x1="14" y1="30" x2="48" y2="30" />
            <line x1="14" y1="36" x2="48" y2="36" />
          </g>
        );
      case "guide":
        return (
          <g stroke={stroke} strokeWidth="0.8" fill="none" opacity="0.55">
            <path d="M14 46 L30 16 L46 46 Z" />
          </g>
        );
      case "system":
        return (
          <g stroke={stroke} strokeWidth="0.9" fill="none" opacity="0.7">
            <path d="M8 30 Q15 18 22 30 T36 30 T50 30" />
            <path d="M8 36 Q15 24 22 36 T36 36 T50 36" opacity="0.5" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      style={{
        borderRadius: "50%",
        display: "block",
        opacity: dim ? 0.35 : 1,
        filter: ring ? `drop-shadow(0 0 0 oklch(0.7 0.13 ${h}))` : "none",
      }}
    >
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </radialGradient>
        <linearGradient id={id2} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={`oklch(0.95 0.02 ${h})`} stopOpacity="0.4" />
          <stop offset="100%" stopColor={`oklch(0.2 0.04 ${h})`} stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <circle cx="30" cy="30" r="29" fill={`url(#${id})`} />
      <circle cx="30" cy="30" r="29" fill={`url(#${id2})`} />
      <Mark />
      <text
        x="30"
        y="38"
        textAnchor="middle"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="22"
        fontWeight="500"
        fill={`oklch(0.97 0.02 ${h})`}
        style={{ letterSpacing: "0.02em" }}
      >
        {char.glyph}
      </text>
      <circle
        cx="30"
        cy="30"
        r="28.5"
        fill="none"
        stroke={`oklch(0.95 0.05 ${h})`}
        strokeWidth="0.4"
        opacity="0.35"
      />
    </svg>
  );
}

window.CharAvatar = CharAvatar;
