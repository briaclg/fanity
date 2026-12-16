import { useEffect } from 'react'
import MemberCard from '../components/MemberCard'
import { FAN, FAN_AFTER, NEXT_MATCH } from '../data'
import { useNav } from '../nav'

const REVEAL_S = 2.3
const CONFETTI = ['#C9A040', '#C8102E', '#FFFFFF', '#3D5BE0']
const Check = () => <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

/** Shown right after the turnstile scan that validates the season: the card flips to the new tier. */
export default function ScanScreen() {
  const { go, scan } = useNav()
  useEffect(scan, [scan])

  const gained = FAN_AFTER.tier.perks.filter((p) => !FAN.tier.perks.includes(p))

  return (
    <section className="story">
      <div className="slide">
        <p className="kicker"><Check />Billet scanné · OL – {NEXT_MATCH.opponent}</p>
        <div className="flip">
          <div className="flip-in">
            <MemberCard tier={FAN.tier} holder={FAN.name} since={FAN.since} />
            <MemberCard tier={FAN_AFTER.tier} holder={FAN.name} since={FAN.since} />
          </div>
        </div>
      </div>

      <div className="confetti" aria-hidden>
        {Array.from({ length: 36 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, background: CONFETTI[i % 4], animationDelay: `${REVEAL_S + (i % 9) * 0.12}s`, animationDuration: `${2.2 + (i % 5) * 0.35}s` }} />
        ))}
      </div>
      <div className="veil open" />
      <div className="tier-pop" role="dialog" aria-label="Nouveau palier">
        <span className="lbl">Nouveau palier</span>
        <h2 className="bc">Tu passes {FAN_AFTER.tier.name}</h2>
        <p>{FAN_AFTER.seasons} saisons validées. Acquis à vie.</p>
        <ul className="unlocked in">
          {gained.map((p) => <li key={p}><Check />{p}</li>)}
        </ul>
        <button className="btn-wide" onClick={() => go({ mode: 'fan', page: 'accueil' })}>Voir ce qui m'attend</button>
        <button className="btn-line" onClick={() => go({ mode: 'fan', page: 'carte' })}>Voir ma carte</button>
      </div>
    </section>
  )
}
