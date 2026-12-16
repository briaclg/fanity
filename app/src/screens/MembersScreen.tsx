import { useState } from 'react'
import BackOffice from '../components/BackOffice'
import MiniCard from '../components/MiniCard'
import { TIERS, fr } from '../data'

// `scans`: seasons proven by the gates; `imported`: older seasons, known only from the club's subscriber files.
type Member = { name: string; firstScan: number; since: number; scans: number; imported: number }

const MEMBERS: Member[] = [
  { name: 'Jean-Pierre Roche', firstScan: 2018, since: 1998, scans: 8, imported: 19 },
  { name: 'Nadia Benali', firstScan: 2018, since: 2011, scans: 8, imported: 6 },
  { name: 'Camille Martin', firstScan: 2017, since: 2017, scans: 9, imported: 0 },
  { name: 'Marc Vidal', firstScan: 2022, since: 2022, scans: 4, imported: 0 },
  { name: 'Léo Martin', firstScan: 2026, since: 2026, scans: 1, imported: 0 },
]

const FILE = { name: 'abonnes_1998-2018.csv', rows: 31204, matched: 29870, review: 1334, moved: 4120 }

const tierFor = (seasons: number) => TIERS.filter((t) => t.seasons <= seasons).at(-1) ?? TIERS[0]

type Step = 'idle' | 'preview' | 'done'

export default function MembersScreen() {
  const [step, setStep] = useState<Step>('idle')
  const done = step === 'done'
  return (
    <BackOffice
      active="Membres"
      title="Membres"
      note={`${fr(TIERS.reduce((n, t) => n + t.fans, 0))} membres`}
      actions={step === 'idle' ? <button className="bo-btn" onClick={() => setStep('preview')}>Importer des saisons</button> : null}
    >
      {step === 'preview' ? (
        <section className="panel import">
          <h2>Importer d'anciennes saisons</h2>
          <p>Les saisons d'avant le contrôle d'accès viennent des fichiers d'abonnés du club.</p>
          <div className="import-file"><b>{FILE.name}</b><span>{fr(FILE.rows)} lignes · colonnes reconnues : e-mail, n° d'abonné, saison</span></div>
          <div className="import-stats">
            <div><b>{fr(FILE.matched)}</b><span>lignes rattachées à un membre</span></div>
            <div><b>{fr(FILE.review)}</b><span>à vérifier à la main</span></div>
            <div><b>{fr(FILE.moved)}</b><span>membres changent de palier</span></div>
          </div>
          <div className="impact-actions">
            <button className="bo-btn ghost" onClick={() => setStep('idle')}>Annuler</button>
            <button className="bo-btn" onClick={() => setStep('done')}>Importer</button>
          </div>
        </section>
      ) : null}
      {done ? <p className="import-done"><b>Import terminé.</b> Chaque saison garde son origine : scan ou fichier d'abonnés.</p> : null}
      <table className="bo-table members">
        <thead><tr><th>Membre</th><th>Palier</th><th>Membre depuis</th><th>Saisons validées</th><th>Origine</th></tr></thead>
        <tbody>
          {MEMBERS.map((m) => {
            const lifted = done && m.imported > 0
            const tier = tierFor(m.scans + (done ? m.imported : 0))
            return (
              <tr key={m.name} className={lifted ? 'lifted' : undefined}>
                <td><b>{m.name}</b></td>
                <td><span className="member-tier"><MiniCard tier={tier} size="sm" />{tier.name}</span></td>
                <td className="num">{lifted ? m.since : m.firstScan}</td>
                <td className="num">{m.scans + (done ? m.imported : 0)}</td>
                <td>{lifted ? `${m.scans} par scan · ${m.imported} importées` : `${m.scans} par scan`}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </BackOffice>
  )
}
