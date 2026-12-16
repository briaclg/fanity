import { TIERS, type Tier } from './data'

export type Kind = 'prevente' | 'reduction' | 'evenement'

export type Privilege = { kind: Kind; sub?: string; name: string; minTier: Tier; when: string; day?: number; status: 'En cours' | 'Programmé' | 'Inscriptions ouvertes'; stats: [string, string][] }

export const KINDS: Record<Kind, { label: string; plural: string; hint: string; color: string }> = {
  prevente: { label: 'Prévente', plural: 'Préventes', hint: 'Ouvrir la vente d\'un match en avance.', color: '#0B1B4D' },
  reduction: { label: 'Réduction', plural: 'Réductions', hint: 'Un prix membre en boutique ou en billetterie.', color: '#1F6B43' },
  evenement: { label: 'Événement', plural: 'Événements', hint: 'Une expérience réservée, sur inscription ou tirage.', color: '#B8892B' },
}

export const EVENT_TYPES = ['Loge', 'Tour de terrain', 'Entraînement', 'Rencontre avec les joueurs']

/** December 2026: `day` places the privilege on the calendar. */
export const PRIVILEGES: Privilege[] = [
  { kind: 'prevente', name: 'OL – Olympiakos', minTier: TIERS[2], when: '48 h avant · du 1er au 3 déc.', day: 1, status: 'En cours', stats: [['Billets vendus', '3 420'], ['Places réservées', '6 000'], ['Membres éligibles', '9 662']] },
  { kind: 'prevente', name: 'OL – PSG', minTier: TIERS[2], when: '48 h avant · le 4 déc.', day: 4, status: 'Programmé', stats: [['Places réservées', '6 000'], ['Membres éligibles', '9 662']] },
  { kind: 'prevente', name: 'OL – PSG', minTier: TIERS[4], when: '72 h avant · le 3 déc.', day: 3, status: 'Programmé', stats: [['Places réservées', '400'], ['Membres éligibles', '412']] },
  { kind: 'reduction', name: '−5 % en boutique', minTier: TIERS[1], when: 'Toute la saison', status: 'En cours', stats: [['Commandes', '1 840'], ['Membres utilisateurs', '1 210'], ['Membres éligibles', '19 532']] },
  { kind: 'reduction', name: '−10 % en boutique', minTier: TIERS[2], when: 'Toute la saison', status: 'En cours', stats: [['Commandes', '2 960'], ['Membres utilisateurs', '1 720'], ['Membres éligibles', '9 662']] },
  { kind: 'reduction', name: 'Tarif proches −20 %', minTier: TIERS[3], when: 'OL – Olympiakos · 10 déc.', day: 10, status: 'Programmé', stats: [['Billets proches', '2 par membre'], ['Membres éligibles', '3 352']] },
  { kind: 'evenement', sub: 'Entraînement', name: 'Entraînement à huis clos', minTier: TIERS[3], when: 'Mer. 2 déc. · 60 places', day: 2, status: 'Inscriptions ouvertes', stats: [['Inscrits', '47 / 60'], ['Attribution', 'Premiers inscrits'], ['Membres éligibles', '3 352']] },
  { kind: 'evenement', sub: 'Loge', name: 'Loge OL – PSG', minTier: TIERS[2], when: 'Tirage le 10 déc. · 20 places', day: 13, status: 'Inscriptions ouvertes', stats: [['Participants au tirage', '1 284'], ['Places', '20'], ['Membres éligibles', '9 662']] },
  { kind: 'evenement', sub: 'Tour de terrain', name: 'Tour de terrain avant OL – PSG', minTier: TIERS[4], when: 'Dim. 13 déc. · 40 places', day: 13, status: 'Programmé', stats: [['Places', '40'], ['Attribution', 'Tirage pondéré'], ['Membres éligibles', '412']] },
]
