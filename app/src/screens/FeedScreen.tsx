import { useState } from 'react'
import kop from '../assets/news-kop.jpg'
import stade from '../assets/news-stade.jpg'
import tifo from '../assets/news-tifo.jpg'
import PhoneHeader from '../components/PhoneHeader'
import TabBar from '../components/TabBar'
import { EVENT, TIERS } from '../data'
import { useNav } from '../nav'

export default function FeedScreen() {
  const { fan, go } = useNav()
  const [joined, setJoined] = useState(false)
  const invited = fan.tier.seasons >= EVENT.minTier.seasons
  const juninho = TIERS[3]
  const shop = fan.tier.perks.find((p) => p.includes('boutique'))?.replace(' boutique', '')
  const presale = fan.tier.perks.find((p) => p.startsWith('Prévente'))?.replace('Prévente ', '')
  return (
    <>
      <div className="bgimg bg-stade" />
      <PhoneHeader />
      <section className="body feed">
        <h2 className="sec">À la une</h2>
        <article className="news hero">
          <img src={tifo} alt="" />
          <div><span className="tag">Avant-match</span><h2>Derby : le Virage Nord prépare un tifo géant</h2><small>Il y a 2 h</small></div>
        </article>

        <h2 className="sec">Pour les membres {fan.tier.name}</h2>
        <div className="carousel">
          {fan.tier.seasons >= juninho.seasons ? (
            <article className="promo dark">
              <span className="lbl">Nouveau · {juninho.name} et plus</span>
              <h3 className="bc">ENTRAÎNEMENT À HUIS CLOS</h3>
              <p>Mer. 2 déc. · 60 places</p>
              <button className="btn-gold">Je m'inscris</button>
            </article>
          ) : null}
          {invited ? (
            <article className="promo dark">
              <span className="lbl">Tirage au sort · {fan.seasonMatches} chances</span>
              <h3 className="bc">{EVENT.name.toUpperCase()}</h3>
              <p>{EVENT.seats} places · tirage le {EVENT.draw.split(' 2026')[0]}</p>
              <button className={joined ? 'btn-gold done' : 'btn-gold'} onClick={() => setJoined(true)}>{joined ? 'Tu participes' : 'Je participe'}</button>
            </article>
          ) : null}
          {shop ? (
            <article className="promo tier" style={{ background: fan.tier.bg, color: fan.tier.fg }}>
              <span className="lbl">Boutique</span>
              <h3 className="bc">{shop} SUR TOUT</h3>
              <p>Ton prix membre, appliqué au panier</p>
              <button className="btn-light" onClick={() => go({ mode: 'fan', page: 'boutique' })}>Voir la boutique</button>
            </article>
          ) : null}
          <article className="promo uel">
            <span className="lbl">Prévente ouverte</span>
            <h3 className="bc">OL – OLYMPIAKOS</h3>
            <p>{presale} avant le grand public</p>
            <button className="btn-light" onClick={() => go({ mode: 'fan', page: 'billets' })}>Réserver</button>
          </article>
        </div>

        <h2 className="sec">Actus</h2>
        <article className="news">
          <img src={stade} alt="" />
          <div><span className="tag">Interview</span><h3>« Ce match, on le joue pour eux » : le capitaine avant OL – ASSE</h3><small>Il y a 5 h</small></div>
        </article>
        <article className="news">
          <img src={kop} alt="" />
          <div><span className="tag">Académie</span><h3>Les U19 s'imposent 3–1 à Monaco et prennent la tête</h3><small>Hier</small></div>
        </article>
        <article className="news text">
          <div><span className="tag">Féminines</span><h3>OL Lyonnes – Paris FC : 4–0, la série continue</h3><small>Hier</small></div>
        </article>
      </section>
      <TabBar />
    </>
  )
}
