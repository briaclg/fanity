import { useState } from 'react'
import BackOffice from '../components/BackOffice'
import TiltedCard from '../components/TiltedCard'
import { SEASON, TIERS, fr } from '../data'

type Rule = { key: string; label: string; yes: string; no: string; fixed?: string }

const RULES: Rule[] = [
  { key: 'scan', label: 'Match compté', yes: 'Au scan du billet', no: 'À l\'achat du billet' },
  { key: 'transfer', label: 'Transfert de billet', yes: 'Autorisé, compte pour les deux', no: 'Non autorisé' },
  { key: 'season', label: 'Saison validée', yes: '', no: '', fixed: `${SEASON.threshold} matchs à domicile sur ${SEASON.homeMatches}` },
  { key: 'full', label: 'Saison complète', yes: `Bonus aux ${SEASON.homeMatches} matchs`, no: 'Pas de bonus' },
  { key: 'keep', label: 'Palier acquis', yes: 'À vie', no: 'Remis en jeu chaque saison' },
  { key: 'away', label: 'Matchs à l\'extérieur', yes: 'Comptés', no: 'Non comptés' },
]

const INITIAL: Record<string, boolean> = { scan: true, transfer: true, full: true, keep: true, away: false }
const ALL_MEMBERS = TIERS.reduce((n, t) => n + t.fans, 0)

export default function TiersScreen() {
  const [selected, setSelected] = useState(1)
  const [editing, setEditing] = useState(false)
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState('')
  const [extra, setExtra] = useState<Record<number, string[]>>({})
  const [rules, setRules] = useState(INITIAL)
  const [editingRules, setEditingRules] = useState(false)
  const dirty = Object.keys(INITIAL).some((k) => rules[k] !== INITIAL[k])
  const closeRules = () => { setRules(INITIAL); setEditingRules(false) }
  const tier = TIERS[selected]
  const pick = (i: number) => { setSelected(i); setEditing(false); setAdding(false) }
  const launch = () => {
    if (draft.trim()) setExtra((e) => ({ ...e, [selected]: [...(e[selected] ?? []), draft.trim()] }))
    setDraft('')
    setAdding(false)
  }
  return (
    <BackOffice active="Paliers" title="Paliers">
      <section className="panel policy">
          <div className="between">
            <h2>Règles du programme <i className="info" title="Ces règles s'appliquent à tous les paliers.">i</i></h2>
            {editingRules ? null : <button className="edit-link" onClick={() => setEditingRules(true)}>Modifier les règles</button>}
          </div>
          <div className="rules-strip">
          {RULES.map((r) => (
            <div key={r.key} className="rule-row">
              <div><span>{r.label}</span><b>{r.fixed ?? (rules[r.key] ? r.yes : r.no)}</b></div>
              {editingRules ? (
                r.fixed ? (
                  <div className="stepper"><i>−</i><b>{SEASON.threshold}</b><i>+</i></div>
                ) : (
                  <button className={rules[r.key] ? 'toggle on' : 'toggle'} onClick={() => setRules((s) => ({ ...s, [r.key]: !s[r.key] }))} aria-pressed={rules[r.key]} aria-label={r.label} />
                )
              ) : null}
            </div>
          ))}
          </div>
          {editingRules ? (
            <div className={dirty ? 'impact' : 'impact quiet'}>
              {dirty ? (
                <>
                  <svg viewBox="0 0 24 24"><path d="M12 4 2.5 20h19L12 4z" /><path d="M12 10v4.5M12 17.2v.3" /></svg>
                  <div><b>Ce changement touche {fr(ALL_MEMBERS)} membres</b><span>Saisons et paliers seront recalculés.</span></div>
                </>
              ) : null}
              <div className="impact-actions">
                <button className="bo-btn ghost" onClick={closeRules}>Annuler</button>
                <button className={dirty ? 'bo-btn danger' : 'bo-btn'} onClick={() => setEditingRules(false)}>Appliquer</button>
              </div>
            </div>
          ) : null}
      </section>
      <div className="tiers-grid">
        <div className="gallery">
          {TIERS.map((t, i) => (
            <button key={t.name} className={i === selected ? 'on' : undefined} onClick={() => pick(i)}>
              <TiltedCard tier={t} width={92} />
              <div><b>{t.name}</b><span>{t.seasons} saison{t.seasons > 1 ? 's' : ''} · {fr(t.fans)} membres</span></div>
            </button>
          ))}
          <button className="new-tier" aria-label="Ajouter un palier"><span><i>+</i></span><div><b>Nouveau palier</b></div></button>
        </div>
        <div className="panel detail">
          <div className="detail-card">
            <TiltedCard tier={tier} width={310} />
            <button className="edit-link" onClick={() => setEditing((e) => !e)}>{editing ? 'Fermer la modification' : 'Modifier la carte'}</button>
          </div>
          <div className="detail-body">
            <div className="detail-head">
              <div><h2>{tier.name}</h2><span>{tier.seasons} saison{tier.seasons > 1 ? 's' : ''} validée{tier.seasons > 1 ? 's' : ''} · {fr(tier.fans)} membres</span></div>
            </div>
            {editing ? (
              <>
                <div className="two">
                  <label><span>Nom du palier</span><input className="input" key={tier.name} defaultValue={tier.name} /></label>
                  <label><span>Seuil</span><input className="input" key={`${tier.seasons} saison${tier.seasons > 1 ? 's' : ''}`} defaultValue={`${tier.seasons} saison${tier.seasons > 1 ? 's' : ''}`} /></label>
                </div>
                <div className="two">
                  <label>
                    <span>Couleur</span>
                    <div className="swatches">{TIERS.map((c) => <i key={c.name} className={c === tier ? 'on' : undefined} style={{ background: c.bg, borderColor: c.border ?? c.bg }} />)}</div>
                  </label>
                  <label>
                    <span>Motif</span>
                    <div className="segmented"><b className={tier.band ? undefined : 'on'}>Lion</b><b className={tier.band ? 'on' : undefined}>Bande</b></div>
                  </label>
                </div>
                <div className="impact">
                  <svg viewBox="0 0 24 24"><path d="M12 4 2.5 20h19L12 4z" /><path d="M12 10v4.5M12 17.2v.3" /></svg>
                  <div><b>Modifier ce palier touche {fr(tier.fans)} membres</b><span>Leur carte changera dès l'application.</span></div>
                  <div className="impact-actions">
                    <button className="bo-btn ghost" onClick={() => setEditing(false)}>Annuler</button>
                    <button className="bo-btn danger" onClick={() => setEditing(false)}>Appliquer</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="perk-list">
                  <span className="lbl">Avantages en cours</span>
                  {[...tier.perks, ...(extra[selected] ?? [])].map((p) => (
                    <div key={p} className={tier.perks.includes(p) ? undefined : 'new'}><i />{p}{tier.perks.includes(p) ? null : <em>Lancé à l'instant</em>}</div>
                  ))}
                </div>
                {adding ? (
                  <form className="perk-form" onSubmit={(e) => { e.preventDefault(); launch() }}>
                    <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ex. −20 % sur le maillot third jusqu'à dimanche" />
                    <button type="button" className="bo-btn ghost" onClick={() => setAdding(false)}>Annuler</button>
                    <button className="bo-btn">Lancer pour {fr(tier.fans)} membres</button>
                  </form>
                ) : (
                  <button className="bo-btn launch" onClick={() => { setAdding(true); setDraft('') }}>+ Lancer un avantage</button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </BackOffice>
  )
}
