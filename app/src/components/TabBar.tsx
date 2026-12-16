import { type FanPage, useNav } from '../nav'

const TABS: { label: string; page?: FanPage; icon?: React.ReactNode }[] = [
  { label: 'Accueil', page: 'accueil', icon: <><path d="M3.5 10.5 12 3.5l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5.5h4V20" /></> },
  { label: 'Billets', page: 'billets', icon: <><path d="M3.5 9V6.5h17V9a3 3 0 0 0 0 6v2.5h-17V15a3 3 0 0 0 0-6z" /><path d="M14.5 7v2M14.5 11v2M14.5 15v2" /></> },
  { label: 'Ma carte', page: 'carte' },
  { label: 'Boutique', page: 'boutique', icon: <><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></> },
  { label: 'Moi', icon: <><circle cx="12" cy="8.5" r="3.7" /><path d="M4.5 20c1-3.7 4-5.5 7.5-5.5s6.5 1.8 7.5 5.5" /></> },
]

export default function TabBar() {
  const { route, go, scanned } = useNav()
  const notifications = route.page === 'accueil' ? 0 : scanned ? 4 : 3
  return (
    <nav className="tabs">
      {TABS.map((t) => {
        const on = t.page !== undefined && (route.page === t.page || (route.page === 'scan' && t.page === 'carte'))
        const open = t.page ? () => go({ mode: 'fan', page: t.page as FanPage }) : undefined
        return (
          <button key={t.label} className={on ? 'tab on' : 'tab'} onClick={open}>
            {t.icon ? (
              <span className="ico">
                <svg viewBox="0 0 24 24">{t.icon}</svg>
                {t.label === 'Accueil' && notifications > 0 ? <b className="notif">{notifications}</b> : null}
              </span>
            ) : (
              <div className="gap" />
            )}
            {t.label}
          </button>
        )
      })}
      <button className="cta" onClick={() => go({ mode: 'fan', page: 'carte' })} aria-label="Ma carte">
        <svg viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18" /><path d="M6.5 14.5h4" /></svg>
      </button>
    </nav>
  )
}
