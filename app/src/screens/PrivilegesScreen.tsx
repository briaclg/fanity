import { useState } from 'react'
import BackOffice from '../components/BackOffice'
import MiniCard from '../components/MiniCard'
import PrivilegeBuilder from '../components/PrivilegeBuilder'
import { KINDS, type Kind, PRIVILEGES, type Privilege } from '../privileges'

type View = 'list' | 'calendar' | 'builder'

// December 2026 starts on a Tuesday: one leading blank in a Monday-first grid.
const CELLS = [null, ...Array.from({ length: 31 }, (_, i) => i + 1), null, null, null]

export default function PrivilegesScreen() {
  const [view, setView] = useState<View>('list')
  const [filter, setFilter] = useState<Kind | 'all'>('all')
  const [open, setOpen] = useState<Privilege | null>(null)
  return (
    <BackOffice
      active="Privilèges"
      title={view === 'builder' ? 'Nouveau privilège' : 'Privilèges'}
      actions={
        view === 'builder' ? null : (
          <>
            <div className="period">
              <button className={view === 'list' ? 'on' : undefined} onClick={() => setView('list')}>Liste</button>
              <button className={view === 'calendar' ? 'on' : undefined} onClick={() => setView('calendar')}>Calendrier</button>
            </div>
            <button className="bo-btn" onClick={() => setView('builder')}>+ Nouveau privilège</button>
          </>
        )
      }
    >
      {view === 'builder' ? <PrivilegeBuilder onDone={() => setView('list')} /> : null}
      {view === 'list' ? (
        <>
          <div className="dash-tabs">
            <button className={filter === 'all' ? 'on' : undefined} onClick={() => setFilter('all')}>Tous <small>{PRIVILEGES.length}</small></button>
            {(Object.keys(KINDS) as Kind[]).map((k) => (
              <button key={k} className={filter === k ? 'on' : undefined} onClick={() => setFilter(k)}>{KINDS[k].plural} <small>{PRIVILEGES.filter((p) => p.kind === k).length}</small></button>
            ))}
          </div>
          <table className="bo-table priv-table">
            <thead><tr><th>Privilège</th><th>Type</th><th>Palier minimum</th><th>Période</th><th>Statut</th></tr></thead>
            <tbody>
              {PRIVILEGES.filter((p) => filter === 'all' || p.kind === filter).map((p) => (
                <tr key={p.name + p.minTier.name} className={p === open ? 'on' : undefined} onClick={() => setOpen(p)}>
                  <td><b>{p.name}</b></td>
                  <td>{KINDS[p.kind].label}{p.sub ? ` · ${p.sub}` : ''}</td>
                  <td><span className="tier-cell"><MiniCard tier={p.minTier} size="sm" />{p.minTier.name} et plus</span></td>
                  <td>{p.when}</td>
                  <td><span className={p.status === 'Programmé' ? 'state later' : 'state'}>{p.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : null}
      {view === 'calendar' ? (
        <div className="panel cal">
          <div className="between cal-head">
            <h2>Décembre 2026</h2>
            <div className="legend">{(Object.keys(KINDS) as Kind[]).map((k) => <span key={k}><i style={{ background: KINDS[k].color }} />{KINDS[k].plural}</span>)}</div>
          </div>
          <div className="cal-grid days">{['Lun.', 'Mar.', 'Mer.', 'Jeu.', 'Ven.', 'Sam.', 'Dim.'].map((d) => <span key={d}>{d}</span>)}</div>
          <div className="cal-grid">
            {CELLS.map((d, i) => (
              <div key={i} className={d ? undefined : 'off'}>
                {d ? <b>{d}</b> : null}
                {PRIVILEGES.filter((p) => d !== null && p.day === d).map((p) => (
                  <em key={p.name + p.minTier.name} style={{ borderColor: KINDS[p.kind].color }} onClick={() => setOpen(p)}>{p.name}</em>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      {open && view !== 'builder' ? (
        <>
          <div className="drawer-veil" onClick={() => setOpen(null)} />
          <aside className="drawer">
            <div className="between"><span className="lbl">{KINDS[open.kind].label}{open.sub ? ` · ${open.sub}` : ''}</span><button className="edit-link" onClick={() => setOpen(null)}>Fermer</button></div>
            <h2>{open.name}</h2>
            <span className={open.status === 'Programmé' ? 'state later' : 'state'}>{open.status}</span>
            <dl>
              <div><dt>Palier minimum</dt><dd><span className="tier-cell"><MiniCard tier={open.minTier} size="sm" />{open.minTier.name} et plus</span></dd></div>
              <div><dt>Période</dt><dd>{open.when}</dd></div>
              {open.stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <div className="drawer-actions"><button className="bo-btn ghost">Modifier</button><button className="bo-btn ghost">Suspendre</button></div>
          </aside>
        </>
      ) : null}
    </BackOffice>
  )
}
