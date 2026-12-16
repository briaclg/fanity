import { createContext, useContext } from 'react'
import type { Fan } from './data'

export type FanPage = 'accueil' | 'carte' | 'billets' | 'boutique' | 'scan'
export type ClubPage = 'dashboard' | 'paliers' | 'evenement' | 'membres'
export type Route = { mode: 'brief'; page: 'sujet' } | { mode: 'fan'; page: FanPage } | { mode: 'club'; page: ClubPage } | { mode: 'archi'; page: 'schema' }

export type Nav = {
  route: Route
  go: (route: Route) => void
  /** Camille as she is now: before or after the scan that validates her season. */
  fan: Fan
  scanned: boolean
  scan: () => void
  /** Name of the person the next-match seat was passed to, if any. */
  transferredTo: string | null
  transfer: (to: string | null) => void
}

export const NavContext = createContext<Nav | null>(null)

export function useNav(): Nav {
  const nav = useContext(NavContext)
  if (!nav) throw new Error('useNav must be used inside NavContext')
  return nav
}
