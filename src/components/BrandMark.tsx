interface BrandMarkProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Geometric folded origami emblem modeled directly on the Star IT Consultancy Services mark.
 */
export function BrandMark({ className = 'w-8 h-8', variant = 'dark' }: BrandMarkProps) {
  const facetA = variant === 'light' ? '#F8FAFC' : '#0F172A';
  const facetB = variant === 'light' ? '#CBD5E1' : '#334155';
  const facetC = variant === 'light' ? '#93C5FD' : '#1D4ED8';
  const stroke = variant === 'light' ? '#0B1220' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Upper peak origami wing */}
      <polygon points="18,4 24,18 6,21" fill={facetA} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points="18,4 32,20 24,18" fill={facetB} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      {/* Center sharp diagonal fold */}
      <polygon points="6,21 24,18 42,25" fill={facetC} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points="6,21 42,25 22,29" fill={facetB} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      {/* Lower origami return */}
      <polygon points="42,25 28,44 22,29" fill={facetA} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
      <polygon points="22,29 28,44 17,34" fill={facetB} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}
