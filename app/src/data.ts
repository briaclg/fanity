/** `band` is the half-width in px of the red and blue jersey stripe; tiers without it carry the lion. */
export type Tier = { name: string; seasons: number; bg: string; fg: string; border?: string; band?: number; fans: number; perks: string[] }

export const TIERS: Tier[] = [
  { name: 'Gone', seasons: 1, bg: '#FFFFFF', fg: '#0B1B4D', border: '#C9CCD6', band: 9, fans: 18420, perks: ['Prévente 24 h'] },
  { name: 'Govou', seasons: 3, bg: '#8A8B92', fg: '#FFFFFF', band: 28, fans: 9870, perks: ['Prévente 24 h', '−5 % boutique'] },
  { name: 'Lacazette', seasons: 5, bg: '#C8102E', fg: '#FFFFFF', fans: 6310, perks: ['Prévente 48 h', '−10 % boutique'] },
  { name: 'Juninho', seasons: 10, bg: '#C9A040', fg: '#1A1A17', fans: 2940, perks: ['Prévente 48 h', '−10 % boutique', 'Entraînements à huis clos', 'Tarif proches'] },
  { name: 'Di Nallo', seasons: 20, bg: '#151515', fg: '#C9A040', band: 12, fans: 412, perks: ['Prévente 72 h', '−15 % boutique', 'Tour de terrain', 'Hommage sur la pelouse'] },
]

export const SEASON = { label: '26/27', homeMatches: 17, threshold: 9 }

export type Fan = { name: string; initials: string; since: number; seasons: number; matches: number; seasonMatches: number; tier: Tier }

export const FAN: Fan = { name: 'Camille Martin', initials: 'CM', since: 2017, seasons: 9, matches: 142, seasonMatches: 8, tier: TIERS[2] }

/** Camille after the scan of her 9th home match: season validated, tenth season, next tier. */
export const FAN_AFTER: Fan = { ...FAN, seasons: 10, matches: 143, seasonMatches: 9, tier: TIERS[3] }

export const NEXT_MATCH = { opponent: 'ASSE', date: 'Sam. 28 nov.', time: '21:00', round: 'Ligue 1 · J14', block: '12', row: 'F', seat: '14', gate: 'B', stand: 'Virage Nord', doors: '19:00', venue: 'Groupama Stadium' }

export const EVENT = {
  name: 'Loge OL – PSG',
  match: 'OL – PSG · dim. 13 déc. · 20:45',
  minTier: TIERS[2],
  seats: 20,
  opens: '30 nov. 2026 · 10:00',
  draw: '10 déc. 2026 · 18:00',
}

export const eligibleFans = (min: Tier) => TIERS.filter((t) => t.seasons >= min.seasons).reduce((n, t) => n + t.fans, 0)

export const fr = (n: number) => n.toLocaleString('fr-FR').replace(/ /g, ' ')
