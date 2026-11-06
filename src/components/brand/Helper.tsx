import { COLORS, type Outfit } from "@/lib/helper";

/** BrainSpark helper: a friendly lightbulb-shaped character dressed by the wardrobe. */
export function HelperAvatar({ outfit, className }: { outfit: Outfit; className?: string }) {
  const fill = COLORS.find((c) => c.id === outfit.color)?.fill ?? "#1e3a6e";
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label={`${outfit.name} helper`}>
      {outfit.extra === "cape" && <path d="M55 120 L30 210 L170 210 L145 120 Z" fill="#c0392b" />}
      {/* sparks */}
      <g stroke="#f2c230" strokeWidth="6" strokeLinecap="round">
        <line x1="100" y1="8" x2="100" y2="22" /><line x1="40" y1="30" x2="50" y2="40" /><line x1="160" y1="30" x2="150" y2="40" />
      </g>
      {/* body */}
      <path d="M100 35 C55 35 35 70 40 105 C44 130 65 140 70 165 L130 165 C135 140 156 130 160 105 C165 70 145 35 100 35 Z" fill={fill} />
      <rect x="72" y="165" width="56" height="14" rx="5" fill="#9aa5b8" />
      <rect x="78" y="181" width="44" height="12" rx="5" fill="#7d889c" />
      {/* eyes */}
      {outfit.eyes === "round" && (<g fill="#fff"><circle cx="80" cy="95" r="11" /><circle cx="120" cy="95" r="11" /><circle cx="82" cy="97" r="5" fill="#111" /><circle cx="122" cy="97" r="5" fill="#111" /></g>)}
      {outfit.eyes === "happy" && (<g stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round"><path d="M70 98 Q80 86 90 98" /><path d="M110 98 Q120 86 130 98" /></g>)}
      {outfit.eyes === "glasses" && (<g><circle cx="80" cy="95" r="6" fill="#fff" /><circle cx="120" cy="95" r="6" fill="#fff" /><g stroke="#f2c230" strokeWidth="4" fill="none"><circle cx="80" cy="95" r="15" /><circle cx="120" cy="95" r="15" /><line x1="95" y1="95" x2="105" y2="95" /></g></g>)}
      {outfit.eyes === "shades" && (<g fill="#111"><rect x="62" y="85" width="32" height="20" rx="6" /><rect x="106" y="85" width="32" height="20" rx="6" /><rect x="94" y="90" width="12" height="4" /></g>)}
      <path d="M82 125 Q100 140 118 125" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* hats */}
      {outfit.hat === "cap" && (<g fill="#c0392b"><path d="M60 58 Q100 20 140 58 Z" /><rect x="120" y="52" width="40" height="8" rx="4" /></g>)}
      {outfit.hat === "grad" && (<g fill="#111"><polygon points="100,20 160,40 100,60 40,40" /><rect x="80" y="45" width="40" height="18" /><line x1="150" y1="40" x2="150" y2="70" stroke="#f2c230" strokeWidth="4" /></g>)}
      {outfit.hat === "crown" && <polygon points="65,55 70,25 85,42 100,20 115,42 130,25 135,55" fill="#f2c230" />}
      {outfit.hat === "beanie" && (<g><path d="M58 60 Q100 5 142 60 Z" fill="#2e8b57" /><rect x="56" y="54" width="88" height="10" rx="5" fill="#226b43" /><circle cx="100" cy="18" r="9" fill="#fff" /></g>)}
      {/* extras */}
      {outfit.extra === "bow" && (<g fill="#f2c230"><polygon points="100,150 80,140 80,160" /><polygon points="100,150 120,140 120,160" /><circle cx="100" cy="150" r="5" /></g>)}
      {outfit.extra === "scarf" && (<g fill="#e67e22"><rect x="66" y="146" width="68" height="14" rx="6" /><rect x="112" y="152" width="14" height="34" rx="5" /></g>)}
    </svg>
  );
}
