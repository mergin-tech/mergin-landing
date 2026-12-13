import { useId } from 'react';

export const MONOGRAM_VIEWBOX = '0 0 1200 760';

export const MERGIN_MONOGRAM_PATHS = {
  leftRibbon: 'M96 664L428 118C438 102 454 96 474 96H572L244 664H96Z',
  innerFold: 'M476 96H572L688 532L596 664L476 232V96Z',
  rightRibbon: 'M596 664L928 118C938 102 954 96 974 96H1072L744 664H596Z',
  verticalColumn: 'M936 96H1072V664H936V96Z',
} as const;

interface ArchitecturalMonogramProps {
  className?: string;
  opacity?: number;
}

/**
 * Oversized architectural background M geometry inspired directly by Mergin's
 * folded-ribbon monogram mark. Used purely as an atmospheric backdrop while
 * keeping the official logo files untouched for wordmarks.
 */
export function ArchitecturalMonogram({
  className = '',
  opacity = 0.085,
}: ArchitecturalMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const leftGradId = `${uid}-mergin-fold-left`;
  const midGradId = `${uid}-mergin-fold-mid`;
  const rightGradId = `${uid}-mergin-fold-right`;

  return (
    <svg
      viewBox={MONOGRAM_VIEWBOX}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      style={{ opacity }}
    >
      <defs>
        <linearGradient id={leftGradId} x1="120" y1="680" x2="540" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={midGradId} x1="480" y1="90" x2="620" y2="670" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={rightGradId} x1="600" y1="670" x2="1040" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Subtle architectural orbital arcs & precision grid guides */}
      <circle
        cx="640"
        cy="380"
        r="460"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1"
      />
      <circle
        cx="640"
        cy="380"
        r="320"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <line x1="60" y1="96" x2="1140" y2="96" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />
      <line x1="60" y1="664" x2="1140" y2="664" stroke="#FFFFFF" strokeOpacity="0.1" strokeWidth="1" />

      {/* Left diagonal ribbon */}
      <path
        d={MERGIN_MONOGRAM_PATHS.leftRibbon}
        fill={`url(#${leftGradId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.22"
        strokeWidth="1"
      />

      {/* Inner structural fold */}
      <path
        d={MERGIN_MONOGRAM_PATHS.innerFold}
        fill={`url(#${midGradId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Right diagonal ribbon + vertical architectural column */}
      <path
        d={MERGIN_MONOGRAM_PATHS.rightRibbon}
        fill={`url(#${rightGradId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.24"
        strokeWidth="1"
      />
      <path
        d={MERGIN_MONOGRAM_PATHS.verticalColumn}
        fill="#FFFFFF"
        fillOpacity="0.22"
        stroke="#FFFFFF"
        strokeOpacity="0.2"
        strokeWidth="1"
      />
    </svg>
  );
}
