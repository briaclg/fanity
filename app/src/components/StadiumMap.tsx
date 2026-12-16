import { TIERS } from '../data'
import raw from '../stadiumBlocks.json'

export type Block = { id: string; name: string; stand: string; tier: string; points: string; empty: number; transferred: number; mix: number[]; outside?: string }

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7)

// Long-standing members sit mostly behind the goals; the west side holds hospitality and empties most.
const EMPTY: Record<string, number> = { Nord: 3, Sud: 5, Est: 10, Ouest: 16 }
// Share of long-standing members (two highest tiers) by stand, before per-block variation.
const VETERANS: Record<string, number> = { Nord: 50, Sud: 42, Est: 17, Ouest: 11 }

// Zones the programme does not cover: no members there, so no cohort to show.
const OUTSIDE: Record<string, string> = {
  'Sud haute SH3': 'Parcage visiteurs',
  'Sud haute SH6': 'Parcage visiteurs',
  'Ouest inter 111': 'Loges et hospitalités',
  'Ouest inter 112': 'Loges et hospitalités',
  'Ouest inter 113': 'Loges et hospitalités',
}

// Lower rows hold more long-standing members than upper ones, and blocks differ a lot from one to the next.
const mixFor = (stand: string, tier: string, h: number) => {
  const level = tier === 'Basse' ? 9 : tier === 'Haute' ? -9 : 0
  const vets = Math.min(74, Math.max(3, VETERANS[stand] + level + (h % 31) - 15))
  const rest = 100 - vets
  const gone = Math.round(rest * (0.3 + ((h >> 3) % 20) / 100))
  const govou = Math.round((rest - gone) * 0.55)
  return [gone, govou, rest - gone - govou, Math.round(vets * 0.68), vets - Math.round(vets * 0.68)]
}

export const BLOCKS: Block[] = (raw as Omit<Block, 'empty' | 'transferred' | 'mix'>[]).map((b) => {
  const h = hash(b.name)
  const upper = b.tier === 'Haute' ? 4 : b.tier === 'Inter' ? 2 : 0
  return {
    ...b,
    outside: OUTSIDE[b.name],
    empty: Math.max(1, EMPTY[b.stand] + upper + (h % 9) - 3),
    transferred: 4 + (h % 7),
    mix: mixFor(b.stand, b.tier, h),
  }
})

const shade = (empty: number) => {
  const t = Math.min(1, empty / 24)
  const mix = (a: number, b: number) => Math.round(a + (b - a) * t)
  return `rgb(${mix(240, 200)},${mix(236, 16)},${mix(232, 46)})`
}

export type Metric = 'empty' | 'veterans'

/** Share of the block's members in the two highest tiers. */
export const veterans = (b: Block) => Math.round(((b.mix[3] + b.mix[4]) / b.mix.reduce((a, v) => a + v, 0)) * 100)

const blue = (share: number) => {
  const t = Math.min(1, share / 70)
  const mix = (a: number, b: number) => Math.round(a + (b - a) * t)
  return `rgb(${mix(236, 11)},${mix(239, 27)},${mix(248, 77)})`
}

type Props = Readonly<{ active: string; onHover: (name: string) => void; factor?: number; metric?: Metric }>

/** Groupama Stadium seen from above: three rings of blocks around the pitch, east at the top. */
export default function StadiumMap({ active, onHover, factor = 1, metric = 'empty' }: Props) {
  return (
    <svg className="stadium" viewBox="1040 220 1750 1470">
      <rect x="1060" y="240" width="1710" height="1430" rx="420" fill="#E9E6DF" />
      <rect x="1556" y="700" width="716" height="506" rx="10" fill="#2F8F5B" />
      <g fill="none" stroke="#fff" strokeOpacity=".6" strokeWidth="5">
        <rect x="1580" y="722" width="668" height="462" /><path d="M1914 722v462" /><circle cx="1914" cy="953" r="62" />
        <rect x="1580" y="840" width="92" height="226" /><rect x="2156" y="840" width="92" height="226" />
      </g>
      <defs>
        <pattern id="outside" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="22" height="22" fill="#F4F2EC" /><rect width="7" height="22" fill="#CFCBC2" />
        </pattern>
      </defs>
      {BLOCKS.map((b) => (
        <polygon key={b.name} points={b.points} fill={b.outside ? 'url(#outside)' : metric === 'empty' ? shade(b.empty * factor) : blue(veterans(b))} className={b.name === active ? 'block on' : 'block'} onMouseEnter={() => onHover(b.name)} />
      ))}
      <g className="stand-labels">
        <text x="1914" y="262" textAnchor="middle">EST</text><text x="1914" y="1672" textAnchor="middle">OUEST</text>
        <text x="1078" y="953" textAnchor="middle" transform="rotate(-90 1078 953)">NORD</text><text x="2752" y="953" textAnchor="middle" transform="rotate(90 2752 953)">SUD</text>
      </g>
    </svg>
  )
}

export const TIER_COLORS = TIERS.map((t) => ({ name: t.name, bg: t.bg, border: t.border ?? t.bg }))
