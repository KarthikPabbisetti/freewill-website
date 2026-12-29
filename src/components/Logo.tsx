type LogoProps = {
  size?: number;
  className?: string;
};

/**
 * Geometric interlocking FW monogram in brushed gold / champagne,
 * set inside a charcoal badge with thin Art Deco corner hairlines.
 */
export default function Logo({ size = 40, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label="Freewill monogram"
    >
      {/* badge */}
      <rect x="3" y="3" width="58" height="58" fill="#11141B" />
      <rect x="3" y="3" width="58" height="58" stroke="#D8B86A" strokeOpacity="0.22" />
      {/* art deco corner hairlines */}
      <path
        d="M3 17V3h14 M50 3h11v14 M61 47v14H47 M14 61H3V47"
        stroke="#D8B86A"
        strokeOpacity="0.85"
        strokeWidth="1.6"
      />
      <path
        d="M8 20V8h12 M44 8h12v12 M56 44v12H44 M20 56H8V44"
        stroke="#D8B86A"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      {/* W (behind) */}
      <path
        d="M29 17L34 47L39.5 24.5L45 47L50 17"
        stroke="#D8B86A"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* F halo — cuts W so the letters weave */}
      <path
        d="M21 17V47 M21 17H33.5 M21 31.5H30.5"
        stroke="#11141B"
        strokeWidth="8"
        strokeLinecap="square"
      />
      {/* F (in front) */}
      <path
        d="M21 17V47 M21 17H33.5 M21 31.5H30.5"
        stroke="#EDE0B8"
        strokeWidth="3.6"
        strokeLinecap="square"
      />
    </svg>
  );
}
