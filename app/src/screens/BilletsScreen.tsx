import { useState } from 'react'
import asse from '../assets/asse.svg'
import lens from '../assets/lens.svg'
import ligue1 from '../assets/ligue1-light.svg'
import ol from '../assets/ol.svg'
import olympiakos from '../assets/olympiakos.svg'
import om from '../assets/om.svg'
import psg from '../assets/psg.svg'
import uel from '../assets/uel-light.svg'
import PhoneHeader from '../components/PhoneHeader'
import TabBar from '../components/TabBar'
import { NEXT_MATCH } from '../data'
import { useNav } from '../nav'

type Fixture = { away?: boolean; comp: 'l1' | 'uel'; round: string; opp: string; logo: string; date: string; time: string; state: 'mine' | 'presale' | 'soon'; line: string; sub?: string; price?: string }

const COMP = { l1: { logo: ligue1, name: 'Ligue 1' }, uel: { logo: uel, name: 'UEFA Europa League' } }

export default function BilletsScreen() {
  const { fan } = useNav()
  const [tab, setTab] = useState<'home' | 'away'>('home')
  const presale = fan.tier.perks.find((p) => p.startsWith('Prévente'))?.replace('Prévente ', '')
  const home: Fixture[] = [
    { comp: 'l1', round: 'Journée 14', opp: 'ASSE', logo: asse, date: 'SAM. 28 NOV.', time: '21:00', state: 'mine', line: `Ta place · bloc ${NEXT_MATCH.block}` },
    { comp: 'uel', round: 'Phase de ligue · J6', opp: 'OLYMPIAKOS', logo: olympiakos, date: 'JEU. 10 DÉC.', time: '21:00', state: 'presale', line: 'Prévente', sub: `${presale} avant le grand public`, price: 'dès 30 €' },
    { comp: 'l1', round: 'Journée 16', opp: 'PSG', logo: psg, date: 'DIM. 13 DÉC.', time: '20:45', state: 'soon', line: 'Prévente le 1er déc.' },
  ]
  const away: Fixture[] = [
    { away: true, comp: 'l1', round: 'Journée 15 · Vélodrome', opp: 'OM', logo: om, date: 'DIM. 6 DÉC.', time: '20:45', state: 'presale', line: 'Parcage visiteurs', sub: 'Priorité aux membres · 800 places', price: '20 €' },
    { away: true, comp: 'l1', round: 'Journée 17 · Bollaert', opp: 'LENS', logo: lens, date: 'DIM. 20 DÉC.', time: '17:05', state: 'soon', line: 'Ouverture le 8 déc.' },
  ]
  const fixtures = tab === 'home' ? home : away
  return (
    <>
      <div className="bgimg bg-stade" />
      <PhoneHeader />
      <section className="body scroll">
        <h1>Billetterie</h1>
        <div className="seg-tabs">
          <button className={tab === 'home' ? 'on' : undefined} onClick={() => setTab('home')}>Domicile</button>
          <button className={tab === 'away' ? 'on' : undefined} onClick={() => setTab('away')}>Extérieur</button>
        </div>
        {fixtures.map((f) => (
          <article key={f.opp} className={`fixture ${f.comp} ${f.state}`}>
            <header className="fx-comp"><img src={COMP[f.comp].logo} alt={COMP[f.comp].name} /><span>{f.round}</span></header>
            <div className="fx-match">
              <div className="fx-side"><img src={f.away ? f.logo : ol} alt="" /><b className="bc">{f.away ? f.opp : 'OL'}</b></div>
              <div className="fx-when"><span>{f.date}</span><b className="bc">{f.time}</b></div>
              <div className="fx-side"><img src={f.away ? ol : f.logo} alt="" /><b className="bc">{f.away ? 'OL' : f.opp}</b></div>
            </div>
            <div className="fx-strip">
              <div><span className="bc">{f.line.toUpperCase()}</span>{f.sub ? <small>{f.sub}</small> : null}</div>
              {f.state === 'presale' ? <button>Réserver · {f.price}</button> : null}
            </div>
          </article>
        ))}
      </section>
      <TabBar />
    </>
  )
}
