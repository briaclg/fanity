import { useNav } from '../nav'

export default function ModeSwitch() {
  const { route, go } = useNav()
  return (
    <nav className="mode-switch" aria-label="Changer de vue">
      <button className={route.mode === 'brief' ? 'on' : undefined} onClick={() => go({ mode: 'brief', page: 'sujet' })}>Énoncé</button>
      <button className={route.mode === 'fan' ? 'on' : undefined} onClick={() => go({ mode: 'fan', page: 'carte' })}>App supporter</button>
      <button className={route.mode === 'club' ? 'on' : undefined} onClick={() => go({ mode: 'club', page: 'paliers' })}>Back-office club</button>
      <button className={route.mode === 'archi' ? 'on' : undefined} onClick={() => go({ mode: 'archi', page: 'schema' })}>Architecture</button>
    </nav>
  )
}
