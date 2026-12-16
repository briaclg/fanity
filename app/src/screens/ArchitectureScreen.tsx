import { useEffect, useState } from 'react'
import { Excalidraw, convertToExcalidrawElements } from '@excalidraw/excalidraw'
import '@excalidraw/excalidraw/index.css'

type Skeleton = NonNullable<Parameters<typeof convertToExcalidrawElements>[0]>[number]
type TextHeight = NonNullable<Extract<Skeleton, { type: "text" }>["lineHeight"]>
type Box = { x: number; y: number; w: number; h: number }

// Bump to redraw from the lists below instead of the board saved in the browser.
const STORE = 'fanity-architecture-excalidraw-v44'
const INK = '#1e1e1e'
// Dashed grey = already in Eventori; a colour = built for Fanity.
const COLORS = { eventori: '#868e96', queue: '#e8590c', worker: '#6741d9', api: '#1971c2', store: '#2f9e44', front: '#0c8599', importer: '#c2255c', fanity: '#343a40' }

const W = 290
const BOXES: [id: string, x: number, y: number, w: number, h: number, text: string, kind: keyof typeof COLORS][] = [
  ['shop', 400, -190, W, 110, 'Boutique du club\nservice tiers', 'eventori'],
  ['ticketing', 0, 40, W, 110, 'Ticketing\nsite de vente + back-end', 'eventori'],
  ['gate', 0, 300, W, 110, 'Access Control\nservice des portiques', 'eventori'],
  ['bus', 400, 300, W, 110, 'Event Bus\nticket.validated', 'eventori'],
  ['others', 400, 500, W, 110, 'Other Subscriptions\nCRM · affluence · …', 'eventori'],
  ['queue', 820, 300, W, 110, 'Fanity Subscription\nqueue de messages', 'queue'],
  ['worker', 1220, 300, W, 110, 'Loyalty Worker\nworker · consomme la queue', 'worker'],
  ['api', 1620, 40, W, 110, 'Loyalty API\nAPI HTTP', 'api'],
  ['db', 1220, 600, 690, 120, 'PostgreSQL\nbase · attendance, paliers, rules', 'store'],
  ['import', 800, 605, W, 110, 'Import historique\nscript · CSV anciennes saisons', 'importer'],
  ['office', 2080, 40, W, 110, 'Back-office club\nweb app', 'front'],
  ['app', 2080, 300, W, 110, 'App fan\napp mobile', 'front'],
  ['push', 2080, 620, W, 110, 'Push Service\nAPNs · FCM', 'eventori'],
]

const ZONES: [x: number, y: number, w: number, h: number, text: string, kind: keyof typeof COLORS][] = [
  [-40, -40, 770, 700, 'EXISTE DÉJÀ · billetterie et contrôle d\'accès', 'eventori'],
  [760, -210, 1190, 1010, 'BACK-END FANITY · à construire', 'fanity'],
  [2040, -210, 370, 670, 'INTERFACES · ce que les gens voient', 'front'],
]

// Hand-drawn things of the physical world; arrows attach to their invisible bounding box.
const THINGS: Record<string, Box> = {
  camille: { x: -800, y: 280, w: 80, h: 140 },
  gateway: { x: -470, y: 250, w: 170, h: 170 },
}

// Numbers follow one scan from the gate to the phone; unnumbered arrows are reads that happen at any time.
// `reply`: a request that waits for its answer, drawn with a head at both ends.
const ARROWS: [from: string, to: string, label: string, reply?: boolean][] = [
  ['camille', 'gateway', '1. montre son QR'],
  ['gateway', 'gate', '2. scan\n4. ← ok / refusé', true],
  ['gate', 'ticketing', '3. billet valide ?\n← oui / non', true],
  ['gate', 'bus', '5. publie'],
  ['bus', 'queue', '6. copie'],
  ['bus', 'others', 'copie'],
  ['worker', 'queue', '7. pull + ack'],
  ['worker', 'db', '8. écrit attendance\n→ recalcule le palier'],
  ['api', 'db', 'lit les paliers\nécrit les rules', true],
  ['ticketing', 'api', 'quel palier a ce fan ?', true],
  ['shop', 'api', 'quelle réduction pour ce fan ?', true],
  ['import', 'db', 'saisons validées'],
  ['app', 'api', 'mon palier ?', true],
  ['office', 'api', 'paliers, seuils', true],
  ['worker', 'push', '9. palier changé'],
  ['push', 'app', '10. notification'],
]

const line = (x: number, y: number, dx: number, dy: number, group: string, extra: object = {}): Skeleton =>
  ({ type: 'line', x, y, width: Math.abs(dx), height: Math.abs(dy), points: [[0, 0], [dx, dy]], strokeColor: INK, strokeWidth: 2, groupIds: [group], ...extra }) as Skeleton

// Excalidraw reads the x of a centred text as its centre.
const caption = (b: Box, text: string, group: string): Skeleton =>
  ({ type: 'text', x: b.x + b.w / 2, y: b.y + b.h + 10, text, fontSize: 16, textAlign: 'center', groupIds: [group] }) as Skeleton

const CAPTION = 56
const anchor = (id: string, b: Box): Skeleton =>
  ({ type: 'rectangle', id, x: b.x, y: b.y, width: b.w, height: b.h + CAPTION, strokeColor: 'transparent', backgroundColor: 'transparent', groupIds: [id] }) as Skeleton

function person(id: string, text: string, shirt: string): Skeleton[] {
  const b = THINGS[id]
  const cx = b.x + b.w / 2
  return [
    anchor(id, b),
    { type: 'ellipse', x: cx - 19, y: b.y, width: 38, height: 38, strokeColor: INK, backgroundColor: '#ffe8cc', fillStyle: 'solid', groupIds: [id] } as Skeleton,
    line(cx, b.y + 38, 0, 56, id, { strokeColor: shirt, strokeWidth: 4 }),
    line(cx - 30, b.y + 60, 60, 0, id, { strokeColor: shirt, strokeWidth: 4 }),
    line(cx, b.y + 94, -24, 44, id),
    line(cx, b.y + 94, 24, 44, id),
    caption(b, text, id),
  ]
}

function gateway(): Skeleton[] {
  const id = 'gateway'
  const b = THINGS[id]
  const post = { type: 'rectangle', width: 24, height: 120, strokeColor: INK, backgroundColor: '#ced4da', fillStyle: 'hachure', groupIds: [id] }
  return [
    anchor(id, b),
    { ...post, x: b.x + 10, y: b.y + 50 } as Skeleton,
    { ...post, x: b.x + 136, y: b.y + 50 } as Skeleton,
    line(b.x + 34, b.y + 100, 62, 0, id, { strokeWidth: 4 }),
    line(b.x + 34, b.y + 100, 44, 44, id, { strokeWidth: 4 }),
    { type: 'rectangle', x: b.x + 122, y: b.y + 8, width: 48, height: 38, strokeColor: INK, backgroundColor: '#343a40', fillStyle: 'solid', groupIds: [id] } as Skeleton,
    line(b.x + 118, b.y + 30, -52, 30, id, { strokeColor: '#e03131', strokeStyle: 'dashed' }),
    line(b.x + 118, b.y + 36, -38, 44, id, { strokeColor: '#e03131', strokeStyle: 'dashed' }),
    caption(b, 'Portique\nlecteur de QR code', id),
  ]
}

const zone = (x: number, y: number, w: number, h: number, text: string, color: string): Skeleton[] => [
  { type: 'rectangle', x, y, width: w, height: h, strokeColor: color, strokeStyle: 'dashed', backgroundColor: 'transparent', roundness: { type: 3 } } as Skeleton,
  { type: 'text', x: x + 18, y: y + 12, text, fontSize: 18, strokeColor: color } as Skeleton,
]

// The database is a cylinder: its box is the body, hidden behind a rim at each end.
const RIM = 22
function cylinderEnds(end: 'top' | 'bottom'): Skeleton[] {
  const [, x, y, w, h] = BOXES.find(([id]) => id === 'db')!
  const rim = (cy: number) =>
    ({ type: 'ellipse', x, y: cy - RIM, width: w, height: 2 * RIM, strokeColor: COLORS.store, backgroundColor: '#ffffff', fillStyle: 'solid' }) as Skeleton
  if (end === 'bottom') return [rim(y + h)]
  const side = { strokeColor: COLORS.store, groupIds: [] }
  return [line(x, y, 0, h, 'db', side), line(x + w, y, 0, h, 'db', side), rim(y)]
}

// Temporary: the tables behind the PostgreSQL box, drawn under the architecture. Set to false to hide them.
const SHOW_DATA_MODEL = false
// `kind`: 'api' = set by the club in the back-office, 'store' = written by the worker.
const TABLES: [id: string, x: number, y: number, title: string, kind: 'api' | 'store', fields: string[], constraint?: string][] = [
  ['rules', 0, 1010, 'Rules · une ligne par club', 'api', ['club_id  → Club', 'matches_to_validate  ·  9', 'transfer_cap']],
  ['club', 480, 1010, 'Club', 'api', ['id', 'name']],
  ['tier', 960, 1010, 'Tier · un palier du club', 'api', ['club_id  → Club', 'name  ·  Gone, Govou…', 'seasons_threshold  ·  1, 3, 5…']],
  ['match', 0, 1320, 'Match', 'api', ['club_id  → Club', 'date', 'season']],
  ['member', 960, 1320, 'Member · un fan', 'store', ['club_id  → Club', 'ticketing_customer_id', 'validated_seasons', 'tier_id  → Tier'], 'unique (club, ticketing_customer_id)'],
  ['presence', 480, 1660, 'Presence · un fan à un match', 'store', ['member_id  → Member', 'match_id  → Match', 'source  ·  scan, transfert'], 'unique (member, match)'],
  ['season', 960, 1660, 'Season · un fan sur une saison', 'store', ['member_id  → Member', 'season', 'match_count', 'validated', 'origin  ·  scan, import, déclaré'], 'unique (member, season)'],
]
const KEYS: [from: string, to: string][] = [
  ['rules', 'club'], ['tier', 'club'], ['match', 'club'], ['member', 'club'], ['member', 'tier'],
  ['presence', 'match'], ['presence', 'member'], ['season', 'member'],
]
const HEADS = { api: '#d0ebff', store: '#d3f9d8' }
const [TABLE_W, HEAD, ROW] = [360, 44, 26]

function dataModel(): Skeleton[] {
  const boxes: Record<string, Box> = {}
  for (const [id, x, y, , , fields, constraint] of TABLES) boxes[id] = { x, y, w: TABLE_W, h: HEAD + (fields.length + (constraint ? 1 : 0)) * ROW + 24 }
  return [
    { type: 'text', x: 0, y: 900, text: 'Modèle de données · ce qu\'il y a dans PostgreSQL', fontSize: 28 } as Skeleton,
    { type: 'text', x: 0, y: 944, text: 'bleu : réglé par le club · vert : écrit par le worker · une flèche = une clé étrangère', fontSize: 16, strokeColor: COLORS.eventori } as Skeleton,
    ...TABLES.flatMap(([id, x, y, title, kind, fields, constraint]) => {
      const group = { groupIds: [`table-${id}`] }
      const rows = y + HEAD + 14
      return [
        { type: 'rectangle', id: `table-${id}`, x, y, width: TABLE_W, height: boxes[id].h, strokeColor: COLORS[kind], backgroundColor: '#ffffff', fillStyle: 'solid', roundness: { type: 3 }, ...group } as Skeleton,
        { type: 'rectangle', x: x + 4, y: y + 4, width: TABLE_W - 8, height: HEAD - 4, strokeColor: 'transparent', backgroundColor: HEADS[kind], fillStyle: 'solid', roundness: { type: 3 }, ...group } as Skeleton,
        { type: 'text', x: x + 16, y: y + 13, text: title, fontSize: 18, strokeColor: INK, ...group } as Skeleton,
        { type: 'text', x: x + 16, y: rows, text: fields.join('\n'), fontSize: 16, lineHeight: (ROW / 16) as TextHeight, strokeColor: INK, ...group } as Skeleton,
        ...(constraint ? [{ type: 'text', x: x + 16, y: rows + fields.length * ROW, text: constraint, fontSize: 16, lineHeight: (ROW / 16) as TextHeight, strokeColor: COLORS.eventori, ...group } as Skeleton] : []),
      ]
    }),
    ...KEYS.map(([from, to]) => {
      const [x, y] = edge(boxes[from], boxes[to])
      const [ex, ey] = edge(boxes[to], boxes[from])
      return { type: 'arrow', x, y, width: Math.abs(ex - x), height: Math.abs(ey - y), points: [[0, 0], [ex - x, ey - y]], strokeColor: COLORS.eventori, strokeWidth: 1, start: { id: `table-${from}` }, end: { id: `table-${to}` } } as Skeleton
    }),
  ]
}

/** Point where the segment from the centre of `a` towards the centre of `b` leaves `a`, plus a small gap. */
function edge(a: Box, b: Box): [number, number] {
  const [ax, ay, bx, by] = [a.x + a.w / 2, a.y + a.h / 2, b.x + b.w / 2, b.y + b.h / 2]
  const [dx, dy] = [bx - ax, by - ay]
  const k = Math.min((a.w / 2 + 8) / Math.abs(dx || 1e-9), (a.h / 2 + 8) / Math.abs(dy || 1e-9))
  return [ax + dx * k, ay + dy * k]
}

function scene() {
  const boxes: Record<string, Box> = {}
  for (const [id, b] of Object.entries(THINGS)) boxes[id] = { ...b, h: b.h + CAPTION }
  for (const [id, x, y, w, h] of BOXES) boxes[id] = { x, y, w, h }
  boxes.db = { ...boxes.db, y: boxes.db.y - RIM, h: boxes.db.h + 2 * RIM }
  const skeletons: Skeleton[] = [
    { type: 'text', x: -890, y: -90, text: 'Fanity · du scan au palier', fontSize: 36 } as Skeleton,
    { type: 'text', x: -890, y: -30, text: 'gris pointillé : existe déjà · couleur : construit pour Fanity', fontSize: 16, strokeColor: COLORS.eventori } as Skeleton,
    ...zone(-890, 180, 660, 340, 'AU STADE', COLORS.queue),
    ...ZONES.flatMap(([x, y, w, h, text, kind]) => zone(x, y, w, h, text, COLORS[kind])),
    ...cylinderEnds('bottom'),
    ...BOXES.map(([id, x, y, width, height, text, kind]) => id === 'db'
      ? ({ type: 'rectangle', id, x, y, width, height, strokeColor: 'transparent', backgroundColor: '#ffffff', fillStyle: 'solid', label: { text, fontSize: 18, strokeColor: INK } }) as Skeleton
      : ({ type: 'rectangle', id, x, y, width, height, strokeColor: COLORS[kind], strokeStyle: kind === 'eventori' ? 'dashed' : 'solid', backgroundColor: kind === 'front' ? '#e3fafc' : 'transparent', fillStyle: 'solid', roundness: { type: 3 }, label: { text, fontSize: 18, strokeColor: INK } }) as Skeleton),
    ...cylinderEnds('top'),
    ...person('camille', 'Camille\nbillet sur son téléphone', '#c8102e'),
    ...gateway(),
    ...ARROWS.map(([from, to, text, reply]) => {
      const [x, y] = edge(boxes[from], boxes[to])
      const [ex, ey] = edge(boxes[to], boxes[from])
      return {
        type: 'arrow', x, y, width: Math.abs(ex - x), height: Math.abs(ey - y), points: [[0, 0], [ex - x, ey - y]],
        strokeColor: INK, start: { id: from }, end: { id: to }, startArrowhead: reply ? 'arrow' : null, label: { text, fontSize: 14 },
      } as Skeleton
    }),
    ...(SHOW_DATA_MODEL ? dataModel() : []),
  ]
  return convertToExcalidrawElements(skeletons)
}

function saved() {
  try {
    const board = JSON.parse(localStorage.getItem(STORE) ?? 'null')
    if (Array.isArray(board) && board.length) return board
  } catch { /* unreadable board: redraw it */ }
  return null
}

type Api = Parameters<NonNullable<React.ComponentProps<typeof Excalidraw>['excalidrawAPI']>>[0]

// Text is measured when the scene is built: redraw once the hand-drawn font is in, or labels come out clipped.
function redrawWhenFontReady(api: Api, tries = 0) {
  const ready = [...document.fonts].some((f) => f.family.includes('Excalifont') && f.status === 'loaded')
  if (!ready && tries < 40) return void window.setTimeout(() => redrawWhenFontReady(api, tries + 1), 150)
  api.updateScene({ elements: scene() })
  fit(api)
}

const fit = (api: Api) => api.scrollToContent(undefined, { fitToViewport: true, viewportZoomFactor: 0.95 })

/** Editable hand-drawn board, pre-drawn from the lists above and kept in the browser between reloads. */
export default function ArchitectureScreen() {
  // Hot reload keeps the old board mounted: keep saving it under its own key, then reload to draw the new one.
  const [store] = useState(STORE)
  useEffect(() => {
    if (store !== STORE) location.reload()
  })
  const [board] = useState(saved)
  return (
    <div className="archi">
      <div className="archi-board">
        <Excalidraw
          langCode="fr-FR"
          initialData={{ elements: board ?? scene(), appState: { viewBackgroundColor: '#ffffff' }, scrollToContent: true }}
          excalidrawAPI={(api) => (board ? window.setTimeout(() => fit(api), 300) : redrawWhenFontReady(api))}
          onChange={(elements) => localStorage.setItem(store, JSON.stringify(elements))}
        />
      </div>
    </div>
  )
}
