import ball from '../assets/shop/ballon-training-fusion-t1.webp'
import scarf from '../assets/shop/home-jersey-scarf-26-27.webp'
import sweat from '../assets/shop/men-s-player-training-sweatshirt-26-27.webp'
import away from '../assets/shop/mens-europe-away-jersey-2627.webp'
import home from '../assets/shop/mens-europe-home-jersey-2627.webp'
import beanie from '../assets/shop/ol-christmas-beanie.webp'
import mug from '../assets/shop/ol-christmas-mug.webp'
import PhoneHeader from '../components/PhoneHeader'
import TabBar from '../components/TabBar'
import { useNav } from '../nav'

const FEATURED = { name: 'Maillot Europe domicile 26/27', price: 100, img: home }

const PRODUCTS = [
  { name: 'Maillot Europe extérieur 26/27', price: 100, img: away },
  { name: 'Sweat d\'entraînement joueur 26/27', price: 85, img: sweat },
  { name: 'Écharpe maillot domicile 26/27', price: 20, img: scarf },
  { name: 'Bonnet de Noël OL', price: 22, img: beanie },
  { name: 'Mug de Noël OL', price: 14, img: mug },
  { name: 'Ballon Training Fusion', price: 25, img: ball },
]

const euros = (n: number) => `${n.toFixed(2).replace('.', ',')} €`

export default function BoutiqueScreen() {
  const { fan } = useNav()
  const perk = fan.tier.perks.find((p) => p.includes('boutique'))
  const rate = perk ? parseInt(perk.replace('−', ''), 10) / 100 : 0
  const price = (p: number) => (rate > 0 ? <><b>{euros(p * (1 - rate))}</b> <s>{euros(p)}</s></> : <b>{euros(p)}</b>)
  return (
    <>
      <div className="bgimg bg-stade" />
      <PhoneHeader />
      <section className="body scroll">
        <div className="between">
          <h1>Boutique</h1>
          {rate > 0 ? (
            <div className="member-price" style={{ background: fan.tier.bg, color: fan.tier.fg }}>
              <b className="bc">−{Math.round(rate * 100)} %</b>
              <span>Membre {fan.tier.name}</span>
            </div>
          ) : null}
        </div>
        <article className="featured">
          <img src={FEATURED.img} alt="" />
          <div><span className="tag">Nouveauté</span><h3>{FEATURED.name}</h3><p>{price(FEATURED.price)}</p></div>
        </article>
        <div className="products">
          {PRODUCTS.map((p) => (
            <article key={p.name}>
              <div className="shot"><img src={p.img} alt="" /></div>
              <h3>{p.name}</h3>
              <p>{price(p.price)}</p>
            </article>
          ))}
        </div>
      </section>
      <TabBar />
    </>
  )
}
