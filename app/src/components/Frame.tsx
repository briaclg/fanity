import { useEffect, useState } from 'react'

type Props = Readonly<{ kind: 'phone' | 'desktop'; children: React.ReactNode }>

const SIZES = { phone: [430, 932], desktop: [1280, 800] } as const

const fitScale = (w: number, h: number) => Math.min(1, (window.innerHeight - 84) / h, (window.innerWidth - 32) / w)

/** Fixed-size device frame, scaled down so it always fits the window above the presenter bar. */
export default function Frame({ kind, children }: Props) {
  const [w, h] = SIZES[kind]
  const [scale, setScale] = useState(() => fitScale(w, h))
  useEffect(() => {
    const fit = () => setScale(fitScale(w, h))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [w, h])
  return (
    <div className="frame-slot" style={{ width: w * scale, height: h * scale }}>
      <main className={kind} style={{ transform: `scale(${scale})` }}>{children}</main>
    </div>
  )
}
