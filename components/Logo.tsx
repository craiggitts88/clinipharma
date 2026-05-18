'use client'

interface LogoProps {
  variant?: 'light' | 'dark'
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  iconOnly?: boolean
}

const sizes = {
  sm: { width: 180, height: 60 },
  md: { width: 240, height: 80 },
  lg: { width: 320, height: 106 },
}

export default function Logo({
  variant = 'dark',
  size = 'md',
  showTagline = true,
  iconOnly = false,
}: LogoProps) {
  const shieldFill    = variant === 'dark' ? '#FFFFFF' : '#0A1F3C'
  const bevelStroke   = variant === 'dark' ? '#E8EDF5' : '#112848'
  const wordmarkClini = variant === 'dark' ? '#FFFFFF' : '#0A1F3C'
  const { width, height } = sizes[size]

  if (iconOnly) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="55 30 152 143"
        width={height}
        height={height}
        aria-label="CliniPharma"
        role="img"
      >
        <path
          d="M130 38 L198 38 L198 108 Q198 148 130 165 Q62 148 62 108 L62 38 Z"
          fill={shieldFill}
        />
        <path
          d="M130 42 L193 42 L193 108 Q193 145 130 160 Q67 145 67 108 L67 42 Z"
          fill="none"
          stroke={bevelStroke}
          strokeWidth="1.5"
        />
        <rect x="124" y="66" width="13" height="64" rx="3.5" fill="#00C49A" />
        <rect x="98"  y="92" width="64" height="13" rx="3.5" fill="#00C49A" />
      </svg>
    )
  }

  const viewHeight = showTagline ? 158 : 140

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`45 20 480 ${viewHeight}`}
      width={width}
      height={height}
      aria-label="CliniPharma — Independent Prescribing"
      role="img"
    >
      {/* Shield */}
      <path
        d="M130 38 L198 38 L198 108 Q198 148 130 165 Q62 148 62 108 L62 38 Z"
        fill={shieldFill}
      />
      {/* Inner bevel */}
      <path
        d="M130 42 L193 42 L193 108 Q193 145 130 160 Q67 145 67 108 L67 42 Z"
        fill="none"
        stroke={bevelStroke}
        strokeWidth="1.5"
      />
      {/* Cross — vertical */}
      <rect x="124" y="66" width="13" height="64" rx="3.5" fill="#00C49A" />
      {/* Cross — horizontal */}
      <rect x="98"  y="92" width="64" height="13" rx="3.5" fill="#00C49A" />

      {/* Wordmark */}
      <text
        x="220"
        y="100"
        fontFamily="Inter, Satoshi, system-ui, -apple-system, sans-serif"
        fontSize="44"
        fontWeight="700"
        letterSpacing="-1.76"
        fill={wordmarkClini}
      >
        CLINI<tspan fill="#00C49A">PHARMA</tspan>
      </text>

      {showTagline && (
        <>
          <text
            x="220"
            y="119"
            fontFamily="Inter, Satoshi, system-ui, -apple-system, sans-serif"
            fontSize="11.5"
            fontWeight="500"
            letterSpacing="2.07"
            fill="#8899BB"
          >
            INDEPENDENT PRESCRIBING
          </text>
          <line x1="220" y1="127" x2="499" y2="127" stroke="#00C49A" strokeWidth="1.5" />
        </>
      )}
    </svg>
  )
}
