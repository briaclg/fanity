import { useState } from 'react'
import BackOffice from '../components/BackOffice'
import MiniCard from '../components/MiniCard'
import StadiumMap, { BLOCKS, type Metric, TIER_COLORS, veterans } from '../components/StadiumMap'
import { TIERS, fr } from '../data'

type Period = 'match' | '6m' | '12m'

// Per tier, lowest to highest: home matches attended per season, renewal rate, members reaching the next tier, share of season-ticket holders.
const TIER_STATS = [
  { attended: '9,4', renewal: 71, next: 2140, subscribers: 34 },
  { attended: '11,2', renewal: 83, next: 1320, subscribers: 58 },
  { attended: '12,6', renewal: 89, next: 780, subscribers: 74 },
  { attended: '14,1', renewal: 94, next: 96, subscribers: 88 },
  { attended: '15,3', renewal: 98, next: 0, subscribers: 96 },
]

const PERK_USAGE = [
  { name: 'Prévente', usage: 64 },
  { name: 'Réduction boutique', usage: 38 },
  { name: 'Loges et événements', usage: 52 },
  { name: 'Tarif proches', usage: 27 },
]

const PERIODS: Record<Period, { label: string; subtitle: string; factor: number; kpis: { label: string; value: string; delta: string }[] }> = {
  match: {
    label: 'Dernier match', subtitle: 'OL – ASSE · sam. 28 nov. 2026', factor: 1,
    kpis: [
      { label: 'No-show des abonnés', value: '11,8 %', delta: '−2,3 pts vs moyenne sur un an' },
      { label: 'Places transférées', value: '7,4 %', delta: '+1,5 pt vs moyenne sur un an' },
      { label: 'Réabonnement · saison 26/27', value: '86 %', delta: '+4 pts vs saison précédente' },
    ],
  },
  '6m': {
    label: '6 derniers mois', subtitle: '9 matchs à domicile · juin à novembre 2026', factor: 1.15,
    kpis: [
      { label: 'No-show des abonnés', value: '13,2 %', delta: '−2,4 pts vs 6 mois précédents' },
      { label: 'Places transférées', value: '6,8 %', delta: '+2,1 pts vs 6 mois précédents' },
      { label: 'Réabonnement · saison 26/27', value: '86 %', delta: '+4 pts vs saison précédente' },
    ],
  },
  '12m': {
    label: '12 derniers mois', subtitle: '19 matchs à domicile · décembre 2025 à novembre 2026', factor: 1.3,
    kpis: [
      { label: 'No-show des abonnés', value: '14,1 %', delta: '−1,9 pt vs 12 mois précédents' },
      { label: 'Places transférées', value: '5,9 %', delta: '+1,8 pt vs 12 mois précédents' },
      { label: 'Réabonnement · saison 26/27', value: '86 %', delta: '+4 pts vs saison précédente' },
    ],
  },
}

const COHORTS = [
  { name: 'Arrivés en 2022', points: [100, 71, 58, 51, 47], color: '#B9B6AE' },
  { name: 'Arrivés en 2024', points: [100, 78, 69], color: '#5E6AD2' },
  { name: 'Arrivés en 2025', points: [100, 84], color: '#C8102E' },
]

export default function DashboardScreen() {
  const [active, setActive] = useState('Ouest inter 114')
  const [period, setPeriod] = useState<Period>('match')
  const view = PERIODS[period]
  const [tab, setTab] = useState<'stade' | 'paliers'>('stade')
  const [metric, setMetric] = useState<Metric>('empty')
  const block = BLOCKS.find((b) => b.name === active) ?? BLOCKS[0]
  const total = block.mix.reduce((a, b) => a + b, 0)
  const maxFans = Math.max(...TIERS.map((t) => t.fans))
  const px = (i: number) => 30 + i * 62
  const py = (v: number) => 118 - (v - 40) * 1.7
  return (
    <BackOffice
      active="Tableau de bord"
      title="Tableau de bord"
      note={view.subtitle}
      actions={
        <div className="period">
          {(Object.keys(PERIODS) as Period[]).map((k) => (
            <button key={k} className={k === period ? 'on' : undefined} onClick={() => setPeriod(k)}>{PERIODS[k].label}</button>
          ))}
        </div>
      }
    >
      <div className="kpis">
        {view.kpis.map((k) => (
          <div key={k.label} className="panel kpi"><span className="lbl">{k.label}</span><b>{k.value}</b><em className="good">{k.delta}</em></div>
        ))}
      </div>
      <div className="dash-tabs">
        <button className={tab === 'stade' ? 'on' : undefined} onClick={() => setTab('stade')}>Vue stade</button>
        <button className={tab === 'paliers' ? 'on' : undefined} onClick={() => setTab('paliers')}>Par palier</button>
      </div>
      {tab === 'stade' ? (
        <div className="dash-grid">
          <div className="panel map">
            <div className="between"><div className="period small">
                <button className={metric === 'empty' ? 'on' : undefined} onClick={() => setMetric('empty')}>Sièges vides</button>
                <button className={metric === 'veterans' ? 'on' : undefined} onClick={() => setMetric('veterans')}>Membres anciens</button>
              </div>
              <span className={`scale ${metric}`}><i />peu<b />beaucoup<u />hors programme</span></div>
            <StadiumMap active={active} onHover={setActive} factor={view.factor} metric={metric} />
            {block.outside ? (
              <div className="block-detail">
                <div><b>Bloc {block.id}</b><span>{block.stand} · {block.tier.toLowerCase()}</span></div>
                <div><b>Hors programme</b><span>{block.outside} · aucun membre dans cette zone</span></div>
              </div>
            ) : (
    <div className="block-detail">
                <div><b>Bloc {block.id}</b><span>{block.stand} · {block.tier.toLowerCase()}</span></div>
                <div><b>{Math.round(block.empty * view.factor)} %</b><span>sièges vides</span></div>
                <div><b>{block.transferred} %</b><span>places transférées</span></div>
                <div><b>{veterans(block)} %</b><span>Juninho et Di Nallo</span></div>
                <div className="mix">
                  <div className="stack">{block.mix.map((v, i) => <i key={TIER_COLORS[i].name} style={{ width: `${(v / total) * 100}%`, background: TIER_COLORS[i].bg, borderColor: TIER_COLORS[i].border }} title={TIER_COLORS[i].name} />)}</div>
                  <span>Membres par palier, de Gone à Di Nallo</span>
                </div>
              </div>
            )}
          </div>
          <div className="dash-side">
            <div className="panel">
              <span className="lbl">Membres par palier</span>
              <div className="bars">
                {TIERS.map((t) => (
                  <div key={t.name}><span>{t.name}</span><i><u style={{ width: `${(t.fans / maxFans) * 100}%`, background: t.bg, borderColor: t.border ?? t.bg }} /></i><b>{fr(t.fans)}</b></div>
                ))}
              </div>
            </div>
            <div className="panel">
              <span className="lbl">Fidélité par cohorte</span>
              <svg className="cohort" viewBox="0 0 300 150">
                {[100, 75, 50].map((v) => <g key={v}><path d={`M30 ${py(v)}H288`} stroke="#E6E4DE" /><text x="24" y={py(v) + 3} textAnchor="end">{v}</text></g>)}
                {[1, 2, 3, 4, 5].map((s, i) => <text key={s} x={px(i)} y="144" textAnchor="middle">S{s}</text>)}
                {COHORTS.map((c) => (
                  <g key={c.name}>
                    <polyline points={c.points.map((v, i) => `${px(i)},${py(v)}`).join(' ')} fill="none" stroke={c.color} strokeWidth="2.2" strokeLinejoin="round" />
                    {c.points.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r="3" fill={c.color} />)}
                  </g>
                ))}
              </svg>
              <div className="legend">{COHORTS.map((c) => <span key={c.name}><i style={{ background: c.color }} />{c.name}</span>)}</div>
              <p className="hint">Part des membres qui valident encore leur saison.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="dash-col">
          <table className="bo-table tier-table-bo">
            <thead><tr><th>Palier</th><th>Membres</th><th>Matchs par saison</th><th>Réabonnement</th><th>Abonnés</th><th>Montent cette saison</th></tr></thead>
            <tbody>
              {TIERS.map((t, i) => {
                const s = TIER_STATS[i]
                return (
                  <tr key={t.name}>
                    <td><MiniCard tier={t} size="sm" /> <b>{t.name}</b></td>
                    <td className="num">{fr(t.fans)}</td>
                    <td className="num">{s.attended}</td>
                    <td className="num">{s.renewal} %</td>
                    <td><div className="meter"><u><s style={{ width: `${s.subscribers}%` }} /></u>{s.subscribers} %</div></td>
                    <td className="num">{s.next ? fr(s.next) : '—'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          <div className="dash-side">
            <div className="panel">
              <span className="lbl">Utilisation des avantages</span>
              <div className="bars usage">
                {PERK_USAGE.map((p) => (
                  <div key={p.name}><span>{p.name}</span><i><u style={{ width: `${p.usage}%`, background: 'var(--navy)', borderColor: 'var(--navy)' }} /></i><b>{p.usage} %</b></div>
                ))}
              </div>
              <p className="hint">Part des membres éligibles qui s'en sont servis.</p>
            </div>
          </div>
        </div>
      )}
    </BackOffice>
  )
}
