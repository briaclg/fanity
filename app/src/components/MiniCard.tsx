import Lion from '../assets/lion.svg?react'
import type { Tier } from '../data'

type Props = Readonly<{ tier: Tier; size?: 'sm' | 'md' }>

/** Thumbnail of a member card: its colour and its motif (jersey stripe or lion), no text. */
export default function MiniCard({ tier, size = 'md' }: Props) {
  return (
    <span className={`minicard ${size}`} style={{ background: tier.bg, color: tier.fg, borderColor: tier.border ?? tier.bg }} title={tier.name}>
      {tier.band ? <i style={{ width: `${Math.round(tier.band * 0.52)}%` }} /> : <Lion aria-hidden />}
    </span>
  )
}
