import type { Tier } from '../data'
import MemberCard from './MemberCard'

type Props = Readonly<{ tier: Tier; width: number }>

const W = 386
const H = 232

/** The real member card, scaled down and tilted in perspective for the back-office. */
export default function TiltedCard({ tier, width }: Props) {
  const k = width / W
  return (
    <div className="tilted" style={{ width, height: H * k }}>
      <div style={{ width: W, transform: `scale(${k})`, transformOrigin: 'top left' }}>
        <MemberCard tier={tier} holder="Prénom Nom" since={2017} />
      </div>
    </div>
  )
}
