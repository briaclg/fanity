import crest from '../assets/ol.svg'
import { type ClubPage, useNav } from '../nav'

type Props = Readonly<{ active: 'Paliers' | 'Privilèges' | 'Tableau de bord' | 'Membres'; title: string; note?: string; actions?: React.ReactNode; children: React.ReactNode }>

const PAGES: Record<string, ClubPage> = { 'Tableau de bord': 'dashboard', Paliers: 'paliers', Privilèges: 'evenement', Membres: 'membres' }

const ICONS: Record<string, React.ReactNode> = {
  Matchs: <><circle cx="12" cy="12" r="8.5" /><path d="m12 7.5 4 2.9-1.500 4.700h-5L8 10.400z" /><path d="M12 3.500v4M20 10.200l-4 .200M17.200 18.800l-2.700-3.700M6.800 18.800l2.700-3.700M4 10.200l4 .200" /></>,
  Abonnements: <><rect x="3" y="5.500" width="18" height="13" rx="2.500" /><circle cx="8.500" cy="11" r="2" /><path d="M5.500 15.500c.6-1.300 1.700-2 3-2s2.400.7 3 2M14 10h4.500M14 13.500h3" /></>,
  "Contrôle d'accès": <><path d="M4 8V5.500A1.500 1.500 0 0 1 5.500 4H8M16 4h2.500A1.500 1.500 0 0 1 20 5.500V8M20 16v2.500a1.500 1.500 0 0 1-1.500 1.500H16M8 20H5.500A1.500 1.500 0 0 1 4 18.500V16" /><path d="M4 12h16" /></>,
  'Tableau de bord': <><path d="M4 19.500h16" /><rect x="5.500" y="11" width="3" height="6" rx=".8" /><rect x="10.500" y="6" width="3" height="11" rx=".8" /><rect x="15.500" y="9" width="3" height="8" rx=".8" /></>,
  Paliers: <><rect x="3" y="8" width="13" height="9" rx="2" /><path d="M7 8V6.500a1.500 1.500 0 0 1 1.500-1.500h10A1.500 1.500 0 0 1 20 6.500v6a1.500 1.500 0 0 1-1.500 1.500H16" /><path d="M5.500 14h3" /></>,
  Privilèges: <><path d="m12 4 2.300 4.800 5.200.700-3.800 3.600.9 5.200-4.600-2.500-4.600 2.500.9-5.200-3.800-3.600 5.200-.700z" /></>,
  Membres: <><circle cx="9" cy="8.500" r="3.200" /><path d="M3 19.500c.8-3.200 3.200-4.800 6-4.800s5.200 1.600 6 4.800" /><circle cx="17" cy="9.500" r="2.500" /><path d="M16.500 14.800c2.300.200 3.900 1.700 4.500 4.200" /></>,
  Boutique: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.500a3 3 0 0 1 6 0V8" /></>,
  Réglages: <><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="12" r="2" /><circle cx="17" cy="17" r="2" /></>,
}

const NAV: { group: string; items: string[] }[] = [
  { group: 'Billetterie', items: ['Matchs', 'Abonnements', "Contrôle d'accès"] },
  { group: 'Fidélité', items: ['Tableau de bord', 'Paliers', 'Privilèges', 'Membres'] },
]

export default function BackOffice({ active, title, note, actions, children }: Props) {
  const { go } = useNav()
  return (
    <div className="bo">
      <aside className="bo-side">
        <div className="bo-brand">eventori</div>
        <div className="bo-club"><img src={crest} alt="" /><div><b>Olympique Lyonnais</b><span>Saison 2026/27</span></div></div>
        {NAV.map((g) => (
          <div key={g.group} className="bo-group">
            <span>{g.group}</span>
            {g.items.map((i) => {
              const page = g.group === 'Fidélité' ? PAGES[i] : undefined
              return (
                <a key={i} className={page && i === active ? 'on' : undefined} onClick={page ? () => go({ mode: 'club', page }) : undefined} style={page ? { cursor: 'pointer' } : undefined}>
                  <svg viewBox="0 0 24 24">{ICONS[i]}</svg>{i}
                </a>
              )
            })}
          </div>
        ))}
        <div className="bo-user"><span>MP</span><div><b>Margaux Perrin</b><small>Responsable billetterie</small></div></div>
      </aside>
      <section className="bo-main">
        <header className="bo-head">
          <div className="bo-title"><span><svg viewBox="0 0 24 24">{ICONS[active]}</svg></span><h1>{title}</h1>{note ? <em>{note}</em> : null}</div>
          <div className="bo-actions">{actions}</div>
        </header>
        <div className="bo-content">{children}</div>
      </section>
    </div>
  )
}
