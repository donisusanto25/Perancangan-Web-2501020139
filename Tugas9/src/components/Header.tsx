type HeaderProps = { cartCount: number }

export default function Header({ cartCount }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="nav container">
        <a className="wordmark" href="#home">kossik<span>.</span><small>COFFEE HOUSE</small></a>
        <nav aria-label="Navigasi utama">
          <a href="#home">Beranda</a><a href="#menu">Menu</a><a href="#story">Cerita Kami</a><a href="#visit">Kunjungi</a>
        </nav>
        <a className="nav-order" href="#menu">Pesan sekarang <span>↗</span><b>{cartCount}</b></a>
      </div>
    </header>
  )
}