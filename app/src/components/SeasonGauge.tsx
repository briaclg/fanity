import { SEASON } from '../data'

type Props = Readonly<{ done: number }>

/** One segment per home match: attended, still needed to validate, then full-season bonus. */
export default function SeasonGauge({ done }: Props) {
  return (
    <div className="gauge">
      {Array.from({ length: SEASON.homeMatches }, (_, i) => (
        <i key={i} className={i < done ? undefined : i < SEASON.threshold ? 'goal' : 'bonus'} />
      ))}
    </div>
  )
}
