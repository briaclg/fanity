import crest from '../assets/ol.svg'
import { useNav } from '../nav'
import PrestigeBadge from './PrestigeBadge'

export default function PhoneHeader() {
  const { fan } = useNav()
  return (
    <header className="top">
      <div className="club"><img src={crest} alt="" />Olympique Lyonnais</div>
      <PrestigeBadge initials={fan.initials} color={fan.tier.bg} />
    </header>
  )
}
