import crest from '../assets/ol.svg'
import { SEASON, TIERS } from '../data'
import { useNav } from '../nav'

type Props = Readonly<{ open: boolean; onClose: () => void }>

const PERKS = [
  { label: 'Événements réservés', icon: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></> },
  { label: 'Priorité sur les grandes affiches', icon: <><path d="M3.5 9V6.5h17V9a3 3 0 0 0 0 6v2.5h-17V15a3 3 0 0 0 0-6z" /><path d="M14.5 7v2M14.5 11v2M14.5 15v2" /></> },
  { label: 'Réductions en boutique', icon: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></> },
  { label: 'Réductions pour vos proches', icon: <><circle cx="9" cy="8.5" r="3.2" /><path d="M3 19.5c.8-3.200 3.200-4.800 6-4.800s5.200 1.600 6 4.800" /><circle cx="17" cy="9.500" r="2.500" /><path d="M16.500 14.800c2.300.2 3.900 1.700 4.500 4.200" /></> },
]

export default function RulesSheet({ open, onClose }: Props) {
  const { fan } = useNav()
  return (
    <>
      <div className={`veil${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`sheet${open ? ' open' : ''}`} aria-label="Programme de fidélité" aria-hidden={!open}>
        <div className="grab" />
        <header className="rules-head">
          <img src={crest} alt="" />
          <div>
            <h2>Programme de fidélité</h2>
            <p>de l'Olympique Lyonnais · Saison 20{SEASON.label.replace('/', '/20')}</p>
          </div>
          <button className="close" onClick={onClose} aria-label="Fermer">
            <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#6B6A65" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </header>
        <ol className="articles">
          <li>
            <h3>Paliers</h3>
            <p>Le palier dépend du nombre de saisons validées. Un palier acquis est définitif.</p>
            <table className="tier-table">
              <tbody>
                {TIERS.map((t) => {
                  const mine = t === fan.tier
                  return (
                    <tr key={t.name} className={mine ? 'mine' : undefined}>
                      <td><i style={{ background: t.bg, borderColor: t.border ?? t.bg }} />{t.name}</td>
                      <td>{mine ? `Votre palier · ${fan.seasons} saisons` : ''}</td>
                      <td>{t.seasons} saison{t.seasons > 1 ? 's' : ''}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </li>
          <li>
            <h3>Avantages</h3>
            <p>Chaque palier ouvre de nouveaux avantages.</p>
            <ul className="perks">
              {PERKS.map((p) => (
                <li key={p.label}><svg viewBox="0 0 24 24">{p.icon}</svg>{p.label}</li>
              ))}
            </ul>
          </li>
          <li>
            <h3>Saison validée</h3>
            <p>Une saison est validée à partir de {SEASON.threshold} matchs à domicile sur {SEASON.homeMatches}.</p>
          </li>
          <li>
            <h3>Match compté</h3>
            <p>Un billet scanné à l'entrée du stade vaut un match, pour son titulaire et pour la personne qui entre.</p>
          </li>
          <li>
            <h3>Saison complète</h3>
            <p>Les {SEASON.homeMatches} matchs à domicile ouvrent droit à un bonus.</p>
          </li>
        </ol>
      </aside>
    </>
  )
}
