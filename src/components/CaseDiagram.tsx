import React from 'react';

interface CaseDiagramProps {
  type: 'frontend' | 'backend' | 'hardware' | 'kobo' | 'community';
  compact?: boolean;
}

export const CaseDiagram: React.FC<CaseDiagramProps> = ({ type, compact = false }) => {
  const heightClass = compact ? 'h-44' : 'h-56';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-xl border border-zinc-200 bg-[#F4F4F5] flex items-center justify-center p-4`}
      aria-hidden="true"
    >
      {/* Subtle architectural grid backdrop */}
      <svg className="absolute inset-0 h-full w-full opacity-40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`grid-${type}-${compact ? 'c' : 'f'}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#D4D4D8" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${type}-${compact ? 'c' : 'f'})`} />
      </svg>

      {type === 'frontend' && (
        <svg viewBox="0 0 360 160" className="relative z-10 w-full max-w-[340px] h-auto" fill="none">
          <rect x="16" y="14" width="328" height="132" rx="8" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <line x1="16" y1="38" x2="344" y2="38" stroke="#E4E4E7" strokeWidth="1" />
          <circle cx="32" cy="26" r="3.5" fill="#CE1126" />
          <circle cx="44" cy="26" r="3.5" fill="#09090B" />
          <circle cx="56" cy="26" r="3.5" fill="#007A3D" />
          <rect x="30" y="52" width="120" height="14" rx="3" fill="#09090B" />
          <rect x="30" y="74" width="170" height="8" rx="2" fill="#A1A1AA" />
          <rect x="30" y="88" width="142" height="8" rx="2" fill="#D4D4D8" />
          <rect x="30" y="110" width="76" height="22" rx="4" fill="#007A3D" />
          <rect x="224" y="52" width="104" height="80" rx="6" fill="#F4F4F5" stroke="#E4E4E7" strokeWidth="1.25" />
          <path d="M242 96 L262 76 L278 90 L294 72 L314 96" stroke="#007A3D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="258" cy="70" r="4" fill="#007A3D" opacity="0.25" />
        </svg>
      )}

      {type === 'backend' && (
        <svg viewBox="0 0 360 160" className="relative z-10 w-full max-w-[340px] h-auto" fill="none">
          {/* Client node */}
          <rect x="20" y="52" width="84" height="56" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <rect x="32" y="66" width="60" height="8" rx="2" fill="#09090B" />
          <rect x="32" y="82" width="44" height="6" rx="2" fill="#A1A1AA" />
          <rect x="32" y="92" width="52" height="6" rx="2" fill="#D4D4D8" />

          {/* Arrow 1 */}
          <path d="M108 80 H136" stroke="#007A3D" strokeWidth="1.75" strokeDasharray="3 3" />
          <path d="M132 75 L138 80 L132 85" stroke="#007A3D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          {/* PHP OOP Logic */}
          <rect x="140" y="42" width="88" height="76" rx="6" fill="#FFFFFF" stroke="#007A3D" strokeWidth="1.5" />
          <rect x="152" y="56" width="64" height="8" rx="2" fill="#007A3D" />
          <rect x="152" y="72" width="56" height="6" rx="2" fill="#71717A" />
          <rect x="152" y="84" width="64" height="6" rx="2" fill="#A1A1AA" />
          <rect x="152" y="96" width="42" height="6" rx="2" fill="#D4D4D8" />

          {/* Arrow 2 */}
          <path d="M232 80 H260" stroke="#007A3D" strokeWidth="1.75" strokeDasharray="3 3" />
          <path d="M256 75 L262 80 L256 85" stroke="#007A3D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          {/* MySQL Cylinder */}
          <path d="M266 56 C266 49 340 49 340 56 V104 C340 111 266 111 266 104 Z" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <ellipse cx="303" cy="56" rx="37" ry="7" fill="#F4F4F5" stroke="#09090B" strokeWidth="1.5" />
          <path d="M266 73 C266 80 340 80 340 73" stroke="#D4D4D8" strokeWidth="1.25" />
          <path d="M266 89 C266 96 340 96 340 89" stroke="#D4D4D8" strokeWidth="1.25" />
        </svg>
      )}

      {type === 'hardware' && (
        <svg viewBox="0 0 360 160" className="relative z-10 w-full max-w-[340px] h-auto" fill="none">
          {/* Desktop monitor */}
          <rect x="34" y="26" width="144" height="92" rx="6" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <rect x="46" y="38" width="120" height="68" rx="3" fill="#F4F4F5" />
          <path d="M64 76 L84 76 L94 58 L108 88 L118 68 L128 76 L148 76" stroke="#007A3D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M88 118 L84 134 H128 L124 118" stroke="#09090B" strokeWidth="1.5" />
          <line x1="72" y1="134" x2="140" y2="134" stroke="#09090B" strokeWidth="1.75" strokeLinecap="round" />

          {/* Tablet unit */}
          <rect x="218" y="34" width="106" height="98" rx="8" fill="#FFFFFF" stroke="#007A3D" strokeWidth="1.5" />
          <rect x="228" y="46" width="86" height="72" rx="3" fill="#F4F4F5" />
          <rect x="238" y="58" width="66" height="10" rx="2" fill="#007A3D" opacity="0.2" />
          <rect x="238" y="76" width="48" height="7" rx="2" fill="#71717A" />
          <rect x="238" y="90" width="58" height="7" rx="2" fill="#A1A1AA" />
          <circle cx="271" cy="125" r="2.5" fill="#CE1126" />
        </svg>
      )}

      {type === 'kobo' && (
        <svg viewBox="0 0 360 160" className="relative z-10 w-full max-w-[340px] h-auto" fill="none">
          {/* Mobile Kobo form */}
          <rect x="42" y="20" width="84" height="120" rx="10" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <rect x="52" y="36" width="64" height="8" rx="2" fill="#007A3D" />
          <rect x="52" y="54" width="64" height="14" rx="3" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="1" />
          <rect x="52" y="76" width="64" height="14" rx="3" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="1" />
          <rect x="52" y="98" width="44" height="14" rx="3" fill="#F4F4F5" stroke="#D4D4D8" strokeWidth="1" />
          <rect x="52" y="120" width="64" height="10" rx="2" fill="#09090B" />

          {/* Sync path */}
          <path d="M134 80 H188" stroke="#007A3D" strokeWidth="1.75" strokeDasharray="4 3" />
          <path d="M182 75 L190 80 L182 85" stroke="#007A3D" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />

          {/* Report sheet */}
          <rect x="198" y="28" width="122" height="104" rx="6" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1.5" />
          <rect x="212" y="44" width="52" height="8" rx="2" fill="#09090B" />
          <line x1="212" y1="62" x2="306" y2="62" stroke="#E4E4E7" strokeWidth="1" />
          <rect x="212" y="72" width="22" height="44" rx="2" fill="#E4E4E7" />
          <rect x="242" y="84" width="22" height="32" rx="2" fill="#D4D4D8" />
          <rect x="272" y="68" width="22" height="48" rx="2" fill="#007A3D" />
        </svg>
      )}

      {type === 'community' && (
        <svg viewBox="0 0 360 160" className="relative z-10 w-full max-w-[340px] h-auto" fill="none">
          <circle cx="180" cy="80" r="24" fill="#FFFFFF" stroke="#007A3D" strokeWidth="1.75" />
          <circle cx="180" cy="80" r="8" fill="#CE1126" />
          <circle cx="76" cy="48" r="16" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <circle cx="76" cy="112" r="16" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <circle cx="284" cy="48" r="16" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <circle cx="284" cy="112" r="16" fill="#FFFFFF" stroke="#09090B" strokeWidth="1.5" />
          <line x1="92" y1="54" x2="158" y2="73" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="92" y1="106" x2="158" y2="87" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="268" y1="54" x2="202" y2="73" stroke="#A1A1AA" strokeWidth="1.5" />
          <line x1="268" y1="106" x2="202" y2="87" stroke="#A1A1AA" strokeWidth="1.5" />
        </svg>
      )}
    </div>
  );
};
