import { useId } from 'react'

type Props = Readonly<{ initials: string; color: string }>

/** Bevelled round emblem in the tier colour: lit rim, shaded inner edge, dark face. */
export default function PrestigeBadge({ initials, color }: Props) {
  const id = useId()
  return (
    <svg className="prestige" viewBox="0 0 48 48" role="img" aria-label={initials}>
      <defs>
        <linearGradient id={`${id}rim`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".45" />
        </linearGradient>
        <linearGradient id={`${id}in`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity=".45" />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id={`${id}face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B2F6E" />
          <stop offset="1" stopColor="#070F2E" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill={color} />
      <circle cx="24" cy="24" r="23" fill={`url(#${id}rim)`} />
      <circle cx="24" cy="24" r="18.5" fill={color} />
      <circle cx="24" cy="24" r="18.5" fill={`url(#${id}in)`} />
      <circle cx="24" cy="24" r="16" fill={`url(#${id}face)`} />
      <circle cx="24" cy="24" r="16" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth=".8" />
      <text x="24" y="24" textAnchor="middle" dominantBaseline="central">{initials}</text>
    </svg>
  )
}
