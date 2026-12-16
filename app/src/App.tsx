import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react'
import Frame from './components/Frame'
import ModeSwitch from './components/ModeSwitch'
import { FAN, FAN_AFTER } from './data'
import { NavContext, type Route } from './nav'
import BilletsScreen from './screens/BilletsScreen'
import BriefScreen from './screens/BriefScreen'
import BoutiqueScreen from './screens/BoutiqueScreen'
import CardScreen from './screens/CardScreen'
import DashboardScreen from './screens/DashboardScreen'
import FeedScreen from './screens/FeedScreen'
import MembersScreen from './screens/MembersScreen'
import PrivilegesScreen from './screens/PrivilegesScreen'
import ScanScreen from './screens/ScanScreen'
import TiersScreen from './screens/TiersScreen'

const ArchitectureScreen = lazy(() => import('./screens/ArchitectureScreen'))

const SCREENS: Record<string, React.ReactNode> = {
  'brief/sujet': null,
  'archi/schema': null,
  'fan/accueil': <FeedScreen />,
  'fan/carte': <CardScreen />,
  'fan/billets': <BilletsScreen />,
  'fan/boutique': <BoutiqueScreen />,
  'fan/scan': <ScanScreen />,
  'club/dashboard': <DashboardScreen />,
  'club/paliers': <TiersScreen />,
  'club/evenement': <PrivilegesScreen />,
  'club/membres': <MembersScreen />,
}

const fromHash = (): Route => {
  const key = window.location.hash.slice(1)
  if (!(key in SCREENS)) return { mode: 'brief', page: 'sujet' }
  const [mode, page] = key.split('/')
  return { mode, page } as Route
}

export default function App() {
  const [route, setRoute] = useState<Route>(fromHash)
  const [scanned, setScanned] = useState(false)
  const go = useCallback((next: Route) => {
    window.location.hash = `${next.mode}/${next.page}`
    setRoute(next)
  }, [])
  const scan = useCallback(() => setScanned(true), [])
  const [transferredTo, transfer] = useState<string | null>(null)

  useEffect(() => {
    const onHash = () => setRoute(fromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const nav = useMemo(() => ({ route, go, scanned, scan, transferredTo, transfer, fan: scanned ? FAN_AFTER : FAN }), [route, go, scanned, scan, transferredTo])
  const key = `${route.mode}/${route.page}`
  return (
    <NavContext.Provider value={nav}>
      <ModeSwitch />
      {route.mode === 'brief' ? (
        <BriefScreen />
      ) : route.mode === 'archi' ? (
        <Suspense fallback={null}><ArchitectureScreen /></Suspense>
      ) : (
        <Frame kind={route.mode === 'fan' ? 'phone' : 'desktop'} key={route.mode}>{SCREENS[key]}</Frame>
      )}
    </NavContext.Provider>
  )
}
