import { useState } from 'react'
import crest from '../assets/ol.svg'
import { TIERS, fr } from '../data'
import { EVENT_TYPES, KINDS, type Kind } from '../privileges'
import Choice from './Choice'
import MiniCard from './MiniCard'

type Props = Readonly<{ onDone: () => void }>

const eligible = (min: number) => TIERS.slice(min).reduce((n, t) => n + t.fans, 0)
const NOTIFS: Record<Kind, [string, string]> = {
  evenement: ['Une loge pour OL – PSG ?', 'Tirage au sort réservé aux membres. Tente ta chance avant le 10 décembre.'],
  reduction: ['Ton prix membre est arrivé', '−10 % sur toute la boutique, appliqué automatiquement à ton panier.'],
  prevente: ['OL – PSG : la prévente est ouverte', 'Tu as 48 h d\'avance sur le grand public pour choisir ta place.'],
}

// Card subtitle and button label suggested for each type.
const CARD: Record<Kind, [string, string]> = {
  evenement: ['20 places · dim. 13 déc. · 20:45', 'Je participe'],
  reduction: ['Ton prix membre, appliqué au panier', 'Voir la boutique'],
  prevente: ['48 h avant le grand public', 'Réserver'],
}

const LOOKS = [
  { name: 'Noir et or', bg: '#151515', fg: '#FFFFFF', accent: '#C9A040', onAccent: '#1A1A17' },
  { name: 'Bleu marine', bg: '#0B1B4D', fg: '#FFFFFF', accent: '#FFFFFF', onAccent: '#0B1B4D' },
  { name: 'Rouge OL', bg: '#C8102E', fg: '#FFFFFF', accent: '#FFFFFF', onAccent: '#C8102E' },
  { name: 'Or', bg: '#C9A040', fg: '#1A1A17', accent: '#1A1A17', onAccent: '#FFFFFF' },
  { name: 'Blanc', bg: '#FFFFFF', fg: '#0B1B4D', accent: '#C8102E', onAccent: '#FFFFFF' },
]

const DEFAULT_LOOK: Record<Kind, number> = { evenement: 0, reduction: 2, prevente: 1 }

const eventName = (sub: string) => (sub === 'Loge' ? 'Loge OL – PSG' : `${sub} · OL – PSG`)

export default function PrivilegeBuilder({ onDone }: Props) {
  const [kind, setKind] = useState<Kind>('evenement')
  const [sub, setSub] = useState('Loge')
  const [min, setMin] = useState(2)
  const [name, setName] = useState(eventName('Loge'))
  const [match, setMatch] = useState('OL – PSG · dim. 13 déc. · 20:45')
  const [places, setPlaces] = useState('20')
  const [draw, setDraw] = useState('Tirage pondéré')
  const [discount, setDiscount] = useState('−10 %')
  const [scope, setScope] = useState('Boutique')
  const [advance, setAdvance] = useState('48 h')
  const [notify, setNotify] = useState(true)
  const [title, setTitle] = useState(NOTIFS.evenement[0])
  const [body, setBody] = useState(NOTIFS.evenement[1])
  const [line, setLine] = useState(CARD.evenement[0])
  const [cta, setCta] = useState(CARD.evenement[1])
  const [place, setPlace] = useState('Carrousel')
  const [rank, setRank] = useState('1re')
  const [color, setColor] = useState(DEFAULT_LOOK.evenement)
  const look = LOOKS[color]
  const pickKind = (k: Kind) => { setKind(k); setTitle(NOTIFS[k][0]); setBody(NOTIFS[k][1]); setLine(CARD[k][0]); setCta(CARD[k][1]); setPlace('Carrousel'); setColor(DEFAULT_LOOK[k]) }
  const tier = TIERS[min]
  const pickSub = (s: string) => { setSub(s); setName(eventName(s)); setPlaces(s === 'Loge' ? '20' : '40') }
  return (
    <div className="builder">
      <div className="period kind-seg">
        {(Object.keys(KINDS) as Kind[]).map((k) => (
          <button key={k} className={k === kind ? 'on' : undefined} onClick={() => pickKind(k)}>{KINDS[k].label}</button>
        ))}
      </div>
      <div className="event-grid">
        <form className="panel form" onSubmit={(e) => e.preventDefault()}>
          {kind === 'evenement' ? (
            <>
              <label>
                <span>Type d'événement</span>
                <div className="chips pick">{EVENT_TYPES.map((s) => <button type="button" key={s} className={s === sub ? 'on' : undefined} onClick={() => pickSub(s)}>{s}</button>)}<span className="add">+ Autre</span></div>
              </label>
              <div className="two">
                <label><span>Nom</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label><span>Match ou date</span><input className="input" value={match} onChange={(e) => setMatch(e.target.value)} /></label>
              </div>
              <div className="two">
                <label><span>Places</span><input className="input" value={places} onChange={(e) => setPlaces(e.target.value)} /></label>
                <label><span>Attribution</span><Choice options={['Tirage pondéré', 'Premier arrivé']} value={draw} onChange={setDraw} /></label>
              </div>
              <p className="hint">Tirage pondéré : une chance par match compté cette saison.</p>
            </>
          ) : kind === 'reduction' ? (
            <>
              <div className="two">
                <label><span>Remise</span><input className="input" value={discount} onChange={(e) => setDiscount(e.target.value)} /></label>
                <label><span>S'applique à</span><Choice options={['Boutique', 'Billetterie', 'Proches']} value={scope} onChange={setScope} /></label>
              </div>
              <div className="two">
                <label><span>Début</span><input className="input" defaultValue="1er déc. 2026" /></label>
                <label><span>Fin</span><input className="input" defaultValue="Fin de saison" /></label>
              </div>
              <p className="hint">La remise s'applique automatiquement au panier du membre.</p>
            </>
          ) : (
            <>
              <label><span>Match</span><input className="input" value={match} onChange={(e) => setMatch(e.target.value)} /></label>
              <div className="two">
                <label><span>Avance sur le grand public</span><Choice options={['24 h', '48 h', '72 h']} value={advance} onChange={(a) => { setAdvance(a); setLine(`${a} avant le grand public`) }} /></label>
                <label><span>Places réservées</span><input className="input" defaultValue="6 000" /></label>
              </div>
              <p className="hint">Ouverture le 4 déc. à 10:00, grand public le 6 déc. à 10:00.</p>
            </>
          )}
          <label>
            <span>Palier minimum</span>
            <div className="tier-pick">
              {TIERS.map((t, i) => (
                <button type="button" key={t.name} className={i === min ? 'on' : i > min ? 'in' : undefined} onClick={() => setMin(i)}><MiniCard tier={t} size="sm" /><small>{t.name}</small></button>
              ))}
            </div>
          </label>
          <div className="notif-builder">
            <div className="between">
              <span className="notif-title">Notification aux membres</span>
              <button type="button" className={notify ? 'toggle on' : 'toggle'} onClick={() => setNotify((n) => !n)} aria-pressed={notify} aria-label="Envoyer une notification" />
            </div>
            {notify ? (
              <>
                <label><span>Titre</span><input className="input" value={title} maxLength={50} onChange={(e) => setTitle(e.target.value)} /></label>
                <label><span>Message <em>{body.length} / 120</em></span><textarea className="input" rows={2} maxLength={120} value={body} onChange={(e) => setBody(e.target.value)} /></label>
              </>
            ) : null}
          </div>
          <div className="form-foot">
            <span><b>{fr(eligible(min))}</b> membres éligibles · {tier.name} et plus</span>
            <div className="builder-actions">
              <button type="button" className="bo-btn ghost" onClick={onDone}>Annuler</button>
              <button type="button" className="bo-btn" onClick={onDone}>Publier</button>
            </div>
          </div>
        </form>
        <aside className="panel preview-pane">
          <span className="lbl">Aperçu côté supporter · modifiable</span>
          {notify ? (
            <div className="pp-notif">
              <img src={crest} alt="" />
              <div>
                <input value={title} maxLength={50} onChange={(e) => setTitle(e.target.value)} aria-label="Titre de la notification" />
                <textarea rows={3} maxLength={120} value={body} onChange={(e) => setBody(e.target.value)} aria-label="Message de la notification" />
              </div>
              <small>maintenant</small>
            </div>
          ) : null}
          <article className="promo" style={{ background: look.bg, color: look.fg }}>
            <span className="lbl" style={{ color: look.accent }}>{kind === 'evenement' ? (draw === 'Tirage pondéré' ? 'Tirage au sort · 8 chances' : `${places} places · premiers inscrits`) : kind === 'reduction' ? scope : 'Prévente ouverte'}</span>
            <input
              className="bc promo-title"
              value={kind === 'evenement' ? name : kind === 'reduction' ? discount : match.split(' · ')[0]}
              onChange={(e) => (kind === 'evenement' ? setName(e.target.value) : kind === 'reduction' ? setDiscount(e.target.value) : setMatch(e.target.value))}
              aria-label="Titre de la carte"
            />
            <input className="promo-line" value={line} onChange={(e) => setLine(e.target.value)} aria-label="Sous-titre de la carte" />
            <input className="promo-cta" style={{ background: look.accent, color: look.onAccent }} value={cta} onChange={(e) => setCta(e.target.value)} size={Math.max(6, cta.length)} aria-label="Bouton de la carte" />
          </article>
          <details className="acc" open>
            <summary>Couleur<span>{look.name}</span></summary>
            <div className="swatches">
              {LOOKS.map((l, i) => (
                <button type="button" key={l.name} className={i === color ? 'on' : undefined} onClick={() => setColor(i)} title={l.name} style={{ background: l.bg }}><i style={{ background: l.accent }} /></button>
              ))}
            </div>
          </details>
          <details className="acc">
            <summary>Emplacement<span>{place}</span></summary>
            <Choice options={['À la une', 'Carrousel', kind === 'reduction' ? 'Boutique' : 'Billetterie']} value={place} onChange={setPlace} />
          </details>
          <details className="acc">
            <summary>Position<span>{rank}</span></summary>
            <Choice options={['1re', '2e', '3e']} value={rank} onChange={setRank} />
          </details>
        </aside>
      </div>
    </div>
  )
}
