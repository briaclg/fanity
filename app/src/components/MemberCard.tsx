import Lion from '../assets/lion.svg?react'
import crest from '../assets/ol.svg'
import type { Tier } from '../data'

type Props = Readonly<{ tier: Tier; holder: string; since: number }>

export default function MemberCard({ tier, holder, since }: Props) {
  return (
    <div className="card" style={{ background: tier.bg, color: tier.fg }}>
      {tier.band ? <div className="band" style={{ width: tier.band * 2 }} /> : <Lion className="lion" aria-hidden />}
      <div className="crest">
        <img src={crest} alt="" />
        <div className="tier">
          <small>MEMBRE</small>
          <b>{tier.name.toUpperCase()}</b>
        </div>
      </div>
      <svg className="chip" width="44" height="34" viewBox="0 0 44 34">
        <rect x=".75" y=".75" width="42.5" height="32.5" rx="6" fill="#E9C46A" stroke="#B8892B" strokeWidth="1.5" />
        <path d="M0 12h14v10H0M44 12H30v10h14M14 0v34M30 0v34" fill="none" stroke="#B8892B" strokeWidth="1.5" />
      </svg>
      <div className="holder">
        <div className="name bc">{holder.toUpperCase()}</div>
        <div className="since">Membre depuis {since}</div>
      </div>
    </div>
  )
}
