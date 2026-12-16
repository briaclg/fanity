import asse from '../assets/asse.svg'
import ol from '../assets/ol.svg'
import { NEXT_MATCH } from '../data'
import { useNav } from '../nav'

type Props = Readonly<{ onTransfer: () => void }>

export default function Ticket({ onTransfer }: Props) {
  const { transferredTo, transfer, scanned } = useNav()
  const m = NEXT_MATCH
  return (
    <div className="ticket-wrap"><div className="ticket">
      <div className="match">
        <div className="between lbl">
          <span>Prochain match</span>
          <span>{m.round}</span>
        </div>
        <div className="between">
          <div className="team bc">
            <img src={ol} alt="" />
            OL
          </div>
          <div className="date">
            {m.date}
            <small>{m.time}</small>
          </div>
          <div className="team bc">
            {m.opponent}
            <img src={asse} alt="" style={{ height: 46 }} />
          </div>
        </div>
      </div>
      <div className="seat between">
        <div className="cols">
          <div><span>BLOC</span><b>{m.block}</b></div>
          <div><span>RANG</span><b>{m.row}</b></div>
          <div><span>PLACE</span><b>{m.seat}</b></div>
        </div>
        {scanned ? null : transferredTo ? (
          <div className="passed"><b>Transférée à {transferredTo.split(' ')[0]}</b><button onClick={() => transfer(null)}>Reprendre ma place</button></div>
        ) : (
          <button className="cant-come" onClick={onTransfer}>Je ne peux pas venir</button>
        )}
      </div>
    </div></div>
  )
}
