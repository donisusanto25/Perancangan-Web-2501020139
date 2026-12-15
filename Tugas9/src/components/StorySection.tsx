const fotoZidan = new URL("../../Foto/Zidan.jpeg", import.meta.url).href;
export default function StorySection() {
  return (
    <section className="story-section" id="story">
      <div className="container story-grid">
        <div className="story-image"><img src={fotoZidan} alt="Interior coffee shop yang hangat"/><span>EST. WITH GOOD INTENTION</span></div>
        <div className="story-copy"><p className="eyebrow">MORE THAN JUST COFFEE</p><h2>Tempat singgah,<br/><em>tempat cerita.</em></h2><p>Kossik lahir dari hal sederhana: keinginan untuk punya tempat menikmati kopi tanpa terburu-buru. Kami percaya minuman enak terasa lebih spesial ketika dibagikan dengan orang-orang yang tepat.</p><a href="#visit" className="text-link">Cari tahu lebih banyak ↗</a><div className="story-signature">See you over coffee<span>— Kossik team</span></div></div>
      </div>
    </section>
  )
}