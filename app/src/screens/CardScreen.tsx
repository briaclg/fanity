import { useState } from 'react'
import badge from '../assets/apple-wallet-badge.svg'
import MemberCard from '../components/MemberCard'
import PhoneHeader from '../components/PhoneHeader'
import QrSheet from '../components/QrSheet'
import RulesSheet from '../components/RulesSheet'
import SeasonGauge from '../components/SeasonGauge'
import TabBar from '../components/TabBar'
import Ticket from '../components/Ticket'
import TransferSheet from '../components/TransferSheet'
import { SEASON } from '../data'
import { useNav } from '../nav'

export default function CardScreen() {
  const { fan } = useNav()
  const [rulesOpen, setRulesOpen] = useState(false)
  const [qrOpen, setQrOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const left = SEASON.threshold - fan.seasonMatches
  const toFull = SEASON.homeMatches - fan.seasonMatches
  return (
    <>
      <div className="bgimg bg-stade" />
      <PhoneHeader />
      <section className="body">
        <h1>Ma carte</h1>
        <MemberCard tier={fan.tier} holder={fan.name} since={fan.since} />
        <div className="wallet">
          <img src={badge} alt="Add to Apple Wallet" />
          <button className="qr-btn" onClick={() => setQrOpen(true)}>
            <svg width="26" height="26" viewBox="0 0 18 18"><g fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="1" y="1" width="6" height="6" rx="1" /><rect x="11" y="1" width="6" height="6" rx="1" /><rect x="1" y="11" width="6" height="6" rx="1" /></g><g fill="currentColor"><rect x="3" y="3" width="2" height="2" /><rect x="13" y="3" width="2" height="2" /><rect x="3" y="13" width="2" height="2" /><rect x="10.5" y="10.5" width="2.6" height="2.6" /><rect x="14.4" y="10.5" width="2.6" height="2.6" /><rect x="10.5" y="14.4" width="2.6" height="2.6" /><rect x="14.4" y="14.4" width="2.6" height="2.6" /></g></svg>
            <span><small>Afficher mon</small>QR code</span>
          </button>
        </div>
        <Ticket onTransfer={() => setTransferOpen(true)} />
        <div className="season">
          <div className="between head">
            <span>Ta saison {SEASON.label}</span>
            <span>{fan.seasonMatches} / {SEASON.homeMatches} matchs</span>
          </div>
          <SeasonGauge done={fan.seasonMatches} />
          <div className="between">
            <span className="msg">
              {left <= 0
                ? `Saison validée · encore ${toFull} matchs pour la saison complète`
                : `${left === 1 ? "Plus qu'un match" : `Plus que ${left} matchs`} pour valider ta ${fan.seasons + 1}e saison`}
            </span>
            <button className="help" onClick={() => setRulesOpen(true)} aria-label="Comment ça marche">?</button>
          </div>
        </div>
      </section>
      <TabBar />
      <RulesSheet open={rulesOpen} onClose={() => setRulesOpen(false)} />
      <QrSheet open={qrOpen} onClose={() => setQrOpen(false)} />
      <TransferSheet open={transferOpen} onClose={() => setTransferOpen(false)} />
    </>
  )
}
