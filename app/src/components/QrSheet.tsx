import { useState } from 'react'
import asse from '../assets/asse.svg'
import ol from '../assets/ol.svg'
import { NEXT_MATCH } from '../data'
import { useNav } from '../nav'
import QrCode from './QrCode'

type Props = Readonly<{ open: boolean; onClose: () => void }>

export default function QrSheet({ open, onClose }: Props) {
  const { fan, go, scan, scanned } = useNav()
  const m = NEXT_MATCH
  // Demo shortcut: touching the code stands in for the turnstile reading it.
  const [reading, setReading] = useState(false)
  const onScan = scanned || reading ? undefined : () => {
    setReading(true)
    window.setTimeout(() => { scan(); go({ mode: 'fan', page: 'scan' }) }, 1700)
  }
  return (
    <>
      <div className={`veil${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`sheet pass-sheet${open ? ' open' : ''}`} aria-label="Mon billet" aria-hidden={!open}>
        <div className="grab" />
        <div className="pass">
          <header className="pass-head">
            <img src={ol} alt="" />
            <div><b>OL – {m.opponent}</b><span>{m.date} · {m.time} · {m.venue}</span></div>
            <img src={asse} alt="" />
          </header>
          <div className="pass-code">
            <button className={`pass-qr${reading ? ' reading' : ''}`} onClick={onScan} aria-label="QR code du billet"><QrCode value={`OL-0017482-${m.gate}${m.block}${m.row}${m.seat}`} /><i className="laser" /><i className="read-ok"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></i></button>
            <div className="pass-holder"><b>{fan.name}</b><span>{scanned ? 'Scanné · match compté' : reading ? 'Lecture au portique…' : 'À présenter à l\'entrée'}</span></div>
          </div>
          <div className="pass-cut" />
          <div className="pass-grid">
            <div><span>PORTE</span><b>{m.gate}</b></div>
            <div><span>BLOC</span><b>{m.block}</b></div>
            <div><span>RANG</span><b>{m.row}</b></div>
            <div><span>PLACE</span><b>{m.seat}</b></div>
          </div>
          <p className="pass-venue">{m.stand} · ouverture des portes à {m.doors}</p>
        </div>
      </aside>
    </>
  )
}
