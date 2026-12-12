import type { CampaignVisualKey } from '../data/portfolioData';

interface CampaignVisualProps {
  visualKey: CampaignVisualKey;
  client: string;
  className?: string;
}

export default function CampaignVisual({
  visualKey,
  client,
  className = '',
}: CampaignVisualProps) {
  if (visualKey === 'social') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1C2F61] via-[#304B8E] to-[#4688BD] ${className}`}
      >
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Hình ảnh chiến dịch Social Media cho ${client}`}
        >
          <defs>
            <radialGradient id="socialGlow" cx="78%" cy="22%" r="55%">
              <stop offset="0%" stopColor="#83D7EA" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#4688BD" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="400" fill="url(#socialGlow)" />
          <circle cx="525" cy="86" r="108" fill="#83D7EA" fillOpacity="0.25" />
          <circle cx="96" cy="340" r="120" fill="#FFFFFF" fillOpacity="0.1" />

          {/* Editorial Reels / Social Story Cards */}
          <g transform="translate(86, 54) rotate(-5)">
            <rect width="170" height="278" rx="22" fill="#FFFFFF" fillOpacity="0.96" />
            <rect x="14" y="14" width="142" height="170" rx="14" fill="#EAF6FB" />
            <circle cx="85" cy="94" r="42" fill="#4688BD" fillOpacity="0.9" />
            <circle cx="105" cy="76" r="22" fill="#83D7EA" fillOpacity="0.92" />
            <rect x="16" y="200" width="96" height="10" rx="5" fill="#304B8E" fillOpacity="0.9" />
            <rect x="16" y="218" width="128" height="7" rx="3.5" fill="#64748B" fillOpacity="0.5" />
            <rect x="16" y="233" width="84" height="7" rx="3.5" fill="#64748B" fillOpacity="0.35" />
            <rect x="16" y="250" width="54" height="14" rx="7" fill="#E6F6FB" />
          </g>

          {/* Main Center Phone Reel */}
          <g transform="translate(238, 36)">
            <rect width="184" height="306" rx="26" fill="#1C2F61" />
            <rect x="10" y="10" width="164" height="286" rx="18" fill="#FFFFFF" />
            <rect x="20" y="22" width="144" height="196" rx="14" fill="#304B8E" />
            <circle cx="92" cy="118" r="54" fill="#83D7EA" fillOpacity="0.35" />
            <polygon points="82,98 82,138 116,118" fill="#FFFFFF" />
            <rect x="22" y="232" width="108" height="10" rx="5" fill="#304B8E" />
            <rect x="22" y="250" width="140" height="7" rx="3.5" fill="#94A3B8" />
            <rect x="22" y="266" width="86" height="18" rx="9" fill="#83D7EA" fillOpacity="0.3" />
          </g>

          {/* Floating Engagement Card */}
          <g transform="translate(410, 126) rotate(4)">
            <rect width="168" height="122" rx="18" fill="#FFFFFF" fillOpacity="0.97" />
            <rect x="18" y="20" width="56" height="8" rx="4" fill="#83D7EA" />
            <text x="18" y="64" fill="#304B8E" fontSize="30" fontWeight="700" fontFamily="Montserrat, sans-serif">
              2.4M+
            </text>
            <rect x="18" y="80" width="112" height="7" rx="3.5" fill="#CBD5E1" />
            <rect x="18" y="94" width="76" height="7" rx="3.5" fill="#4688BD" fillOpacity="0.55" />
          </g>
        </svg>
      </div>
    );
  }

  if (visualKey === 'pr') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F4FAFD] via-[#E6F6FB] to-[#C8ECF6] ${className}`}
      >
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Hình ảnh chiến dịch PR & Báo chí cho ${client}`}
        >
          <circle cx="540" cy="70" r="140" fill="#83D7EA" fillOpacity="0.32" />
          <circle cx="90" cy="340" r="130" fill="#4688BD" fillOpacity="0.16" />

          {/* Editorial Magazine Spread */}
          <g transform="translate(76, 52)">
            <rect width="488" height="296" rx="14" fill="#FFFFFF" stroke="#CBE9F4" strokeWidth="2" />
            <line x1="244" y1="0" x2="244" y2="296" stroke="#E2F2F8" strokeWidth="2" />

            {/* Left Page Editorial Cover */}
            <rect x="22" y="24" width="200" height="248" rx="8" fill="#304B8E" />
            <circle cx="122" cy="140" r="64" fill="#4688BD" fillOpacity="0.9" />
            <circle cx="152" cy="112" r="34" fill="#83D7EA" fillOpacity="0.9" />
            <rect x="40" y="42" width="72" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.75" />
            <rect x="40" y="226" width="140" height="10" rx="5" fill="#FFFFFF" />
            <rect x="40" y="244" width="96" height="7" rx="3.5" fill="#FFFFFF" fillOpacity="0.6" />

            {/* Right Page Article Layout */}
            <rect x="268" y="34" width="68" height="16" rx="8" fill="#E6F6FB" />
            <rect x="268" y="64" width="186" height="14" rx="5" fill="#304B8E" />
            <rect x="268" y="86" width="144" height="14" rx="5" fill="#304B8E" />
            <rect x="268" y="116" width="190" height="8" rx="4" fill="#94A3B8" fillOpacity="0.65" />
            <rect x="268" y="132" width="178" height="8" rx="4" fill="#94A3B8" fillOpacity="0.55" />
            <rect x="268" y="148" width="164" height="8" rx="4" fill="#94A3B8" fillOpacity="0.45" />

            {/* Pull Quote Box */}
            <rect x="268" y="178" width="190" height="86" rx="10" fill="#F4FAFD" stroke="#83D7EA" strokeWidth="1.5" />
            <rect x="284" y="196" width="44" height="6" rx="3" fill="#4688BD" />
            <rect x="284" y="212" width="152" height="8" rx="4" fill="#304B8E" fillOpacity="0.75" />
            <rect x="284" y="228" width="128" height="8" rx="4" fill="#304B8E" fillOpacity="0.5" />
            <rect x="284" y="244" width="84" height="6" rx="3" fill="#83D7EA" />
          </g>
        </svg>
      </div>
    );
  }

  if (visualKey === 'event') {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#1C2F61] via-[#304B8E] to-[#4688BD] ${className}`}
      >
        <svg
          viewBox="0 0 640 400"
          className="w-full h-full object-cover"
          role="img"
          aria-label={`Hình ảnh chiến dịch Event & Activation cho ${client}`}
        >
          <defs>
            <linearGradient id="archBeam" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#83D7EA" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#4688BD" stopOpacity="0.08" />
            </linearGradient>
          </defs>

          {/* Architectural Arches */}
          <path d="M110 350 V160 A100 100 0 0 1 310 160 V350 Z" fill="url(#archBeam)" />
          <path
            d="M270 350 V135 A125 125 0 0 1 520 135 V350 Z"
            fill="#FFFFFF"
            fillOpacity="0.12"
            stroke="#83D7EA"
            strokeOpacity="0.55"
            strokeWidth="2"
          />

          {/* Exhibition Podiums */}
          <rect x="164" y="232" width="92" height="118" rx="8" fill="#FFFFFF" fillOpacity="0.94" />
          <circle cx="210" cy="196" r="24" fill="#83D7EA" />
          <rect x="336" y="206" width="116" height="144" rx="10" fill="#4688BD" />
          <circle cx="394" cy="162" r="32" fill="#FFFFFF" fillOpacity="0.94" />
          <circle cx="394" cy="162" r="14" fill="#83D7EA" />

          {/* Event Pass Badge */}
          <g transform="translate(462, 64) rotate(6)">
            <rect width="120" height="156" rx="14" fill="#FFFFFF" />
            <rect x="44" y="12" width="32" height="6" rx="3" fill="#CBD5E1" />
            <rect x="16" y="32" width="88" height="58" rx="8" fill="#E6F6FB" />
            <circle cx="60" cy="61" r="18" fill="#4688BD" />
            <rect x="16" y="104" width="66" height="8" rx="4" fill="#304B8E" />
            <rect x="16" y="120" width="84" height="6" rx="3" fill="#94A3B8" />
            <rect x="16" y="134" width="52" height="6" rx="3" fill="#83D7EA" />
          </g>

          {/* Floor Line */}
          <line x1="48" y1="350" x2="592" y2="350" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#F4FAFD] via-[#E6F6FB] to-[#C8ECF6] ${className}`}
    >
      <svg
        viewBox="0 0 640 400"
        className="w-full h-full object-cover"
        role="img"
        aria-label={`Hình ảnh chiến dịch Branding cho ${client}`}
      >
        <circle cx="120" cy="84" r="110" fill="#4688BD" fillOpacity="0.16" />
        <circle cx="536" cy="316" r="126" fill="#83D7EA" fillOpacity="0.35" />

        {/* Brand Identity Swatch Fan */}
        <g transform="translate(82, 72)">
          <rect width="146" height="236" rx="16" fill="#304B8E" />
          <rect x="18" y="176" width="64" height="8" rx="4" fill="#FFFFFF" />
          <rect x="18" y="194" width="96" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.65" />
        </g>
        <g transform="translate(174, 96) rotate(6)">
          <rect width="146" height="236" rx="16" fill="#83D7EA" />
          <rect x="18" y="176" width="74" height="8" rx="4" fill="#304B8E" fillOpacity="0.9" />
          <rect x="18" y="194" width="90" height="6" rx="3" fill="#304B8E" fillOpacity="0.5" />
        </g>

        {/* Brand Book / Packaging Card */}
        <g transform="translate(326, 62)">
          <rect width="236" height="276" rx="18" fill="#FFFFFF" stroke="#CBE9F4" strokeWidth="2" />
          <rect x="24" y="26" width="84" height="18" rx="9" fill="#E6F6FB" />
          <text x="24" y="108" fill="#304B8E" fontSize="56" fontWeight="700" fontFamily="Montserrat, sans-serif">
            Aa
          </text>
          <rect x="24" y="132" width="188" height="8" rx="4" fill="#304B8E" fillOpacity="0.85" />
          <rect x="24" y="150" width="152" height="7" rx="3.5" fill="#94A3B8" />
          <rect x="24" y="166" width="168" height="7" rx="3.5" fill="#94A3B8" fillOpacity="0.65" />

          {/* Color Palette Dots */}
          <circle cx="40" cy="226" r="16" fill="#304B8E" />
          <circle cx="82" cy="226" r="16" fill="#4688BD" />
          <circle cx="124" cy="226" r="16" fill="#83D7EA" />
          <circle cx="166" cy="226" r="16" fill="#FFFFFF" stroke="#CBE9F4" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}
