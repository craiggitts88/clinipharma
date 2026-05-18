interface IconProps {
  className?: string
  size?: number
}

const icon = (path: React.ReactNode, viewBox = '0 0 24 24') =>
  ({ className, size = 24 }: IconProps) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {path}
    </svg>
  )

export const IconRx = icon(
  <>
    <path d="M9 3h6a2 2 0 012 2v14a2 2 0 01-2 2H9a2 2 0 01-2-2V5a2 2 0 012-2z"/>
    <path d="M9 9h6M9 13h4M9 17h3"/>
    <path d="M15 14l2 4"/>
  </>
)

export const IconGlobe = icon(
  <>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 3c-2.5 3-4 5.5-4 9s1.5 6 4 9M12 3c2.5 3 4 5.5 4 9s-1.5 6-4 9M3 12h18"/>
  </>
)

export const IconScale = icon(
  <>
    <path d="M12 3v18M5 6l7 3 7-3"/>
    <path d="M5 6c0 2.5-1.5 4.5-3 5.5M19 6c0 2.5 1.5 4.5 3 5.5"/>
    <path d="M2 11.5a5 5 0 0010 0M12 11.5a5 5 0 0010 0"/>
  </>
)

export const IconLung = icon(
  <>
    <path d="M12 4v8"/>
    <path d="M6 8c-3 1-4 4-4 6a4 4 0 008 0V8"/>
    <path d="M18 8c3 1 4 4 4 6a4 4 0 01-8 0V8"/>
  </>
)

export const IconContraception = icon(
  <>
    <path d="M12 22s-8-4-8-12V5l8-2 8 2v5c0 8-8 12-8 12z"/>
    <path d="M9 12l2 2 4-4"/>
  </>
)

export const IconStethoscope = icon(
  <>
    <path d="M4 5a2 2 0 012-2h1a2 2 0 012 2v5a4 4 0 008 0V5a2 2 0 012-2h1a2 2 0 012 2"/>
    <circle cx="17" cy="17" r="3"/>
    <path d="M14 17h-4a4 4 0 01-4-4"/>
  </>
)

export const IconPillOrganiser = icon(
  <>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M3 9h18M9 9v11M15 9v11"/>
    <circle cx="6" cy="14" r="1" fill="currentColor" stroke="none"/>
    <circle cx="12" cy="14" r="1" fill="currentColor" stroke="none"/>
    <circle cx="18" cy="14" r="1" fill="currentColor" stroke="none"/>
  </>
)

export const IconDelivery = icon(
  <>
    <rect x="2" y="7" width="14" height="11" rx="1"/>
    <path d="M16 12h3l3 3v3h-6v-6z"/>
    <circle cx="6" cy="20" r="1.5"/>
    <circle cx="18" cy="20" r="1.5"/>
  </>
)

export const IconSyringe = icon(
  <>
    <path d="M18 2l4 4-1 1-4-4zM15 5l4 4"/>
    <path d="M9 11l1-1 6 6-1 1a5 5 0 01-7-7z"/>
    <path d="M7 17L3 21M11 8l-3 3M13 10l-3 3"/>
  </>
)

export const IconArrow = icon(
  <>
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </>
)

export const IconCalendar = icon(
  <>
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <path d="M3 10h18M8 2v4M16 2v4"/>
  </>
)

export const IconClock = icon(
  <>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 7v5l3 3"/>
  </>
)

export const IconCheck = icon(
  <path d="M20 6L9 17l-5-5"/>
)

export const IconShieldCheck = icon(
  <>
    <path d="M12 22s-8-4-8-12V5l8-2 8 2v5c0 8-8 12-8 12z"/>
    <path d="M9 12l2 2 4-4"/>
  </>
)

export const IconBuilding = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="1"/>
    <path d="M3 9h18M9 3v18"/>
  </>
)

export const IconUser = icon(
  <>
    <circle cx="12" cy="8" r="4"/>
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </>
)

export const IconMedCross = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="2"/>
    <rect x="11" y="7" width="2" height="10" fill="currentColor" stroke="none"/>
    <rect x="7" y="11" width="10" height="2" fill="currentColor" stroke="none"/>
  </>,
  '0 0 24 24'
)
