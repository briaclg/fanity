import { useState } from 'react'
import { NEXT_MATCH } from '../data'
import { useNav } from '../nav'

type Props = Readonly<{ open: boolean; onClose: () => void }>

const CONTACTS = [
  { name: 'Marc Durand', note: 'Membre Govou' },
  { name: 'Léa Martin', note: 'Membre Gone' },
  { name: 'Sami Benali', note: 'Pas encore membre' },
]

export default function TransferSheet({ open, onClose }: Props) {
  const { transfer } = useNav()
  const [to, setTo] = useState(CONTACTS[0].name)
  return (
    <>
      <div className={`veil${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`sheet transfer${open ? ' open' : ''}`} aria-label="Transférer ma place" aria-hidden={!open}>
        <div className="grab" />
        <h2>Transférer ma place</h2>
        <p className="lbl">OL – {NEXT_MATCH.opponent} · {NEXT_MATCH.date} · bloc {NEXT_MATCH.block}, rang {NEXT_MATCH.row}, place {NEXT_MATCH.seat}</p>
        <div className="contacts">
          {CONTACTS.map((c) => (
            <button key={c.name} className={c.name === to ? 'on' : undefined} onClick={() => setTo(c.name)}>
              <span>{c.name.split(' ').map((w) => w[0]).join('')}</span>
              <div><b>{c.name}</b><small>{c.note}</small></div>
              <i />
            </button>
          ))}
        </div>
        <p className="transfer-rule">Ton match compte si le billet est scanné à l'entrée, pour toi et pour {to.split(' ')[0]}.</p>
        <button className="btn-wide" onClick={() => { transfer(to); onClose() }}>Transférer à {to.split(' ')[0]}</button>
      </aside>
    </>
  )
}
