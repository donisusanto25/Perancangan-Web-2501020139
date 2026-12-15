const fotoKossik = new URL("../../Foto/Kossik.jpeg", import.meta.url).href;

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span/> COFFEE FOR YOUR EVERYDAY</div>
          <h1>Temukan jeda<br/>di setiap <em>tegukan.</em></h1>
          <p>Kopi yang diracik dengan rasa, ruang untuk bertemu, dan momen kecil yang layak dinikmati.</p>
          <div className="hero-actions"><a href="#menu" className="button-dark">Jelajahi menu <span>↗</span></a><a href="#story" className="quiet-link">Kenali Kossik</a></div>
          <div className="hero-meta"><strong>01 — 06</strong><span>Small batch · Freshly made · Made for you</span></div>
        </div>
        <div className="hero-visual">
          <img src={fotoKossik} alt="Kossik.id" />
          <div className="round-stamp">BREWED<br/>WITH<br/>CARE <span>✳</span></div>
          <div className="visual-caption"><span>01 / SIGNATURE</span><strong>Kopi Susu Kossik</strong></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>GOOD COFFEE, BETTER DAYS.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
  )
}