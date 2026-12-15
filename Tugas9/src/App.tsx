import { useMemo, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import StorySection from './components/StorySection'
import PromoBanner from './components/PromoBanner'
import Footer from './components/Footer'

export type Drink = {
  id: number
  name: string
  category: 'Coffee' | 'Non-Coffee' | 'Signature'
  price: number
  description: string
  image: string
  label?: string
}

const drinks: Drink[] = [
  {
    id: 1,
    name: 'Kopi Susu Kossik',
    category: 'Signature',
    price: 18000,
    description: 'Espresso, susu segar, dan gula aren dengan rasa seimbang.',
    image: new URL('../Foto/KOPI SUSU.png', import.meta.url).href,
    label: 'Paling dicari'
  },
  {
    id: 2,
    name: 'Palm Sugar Latte',
    category: 'Coffee',
    price: 22000,
    description: 'Latte lembut dengan aroma karamel gula aren.',
    image: new URL('../Foto/AREN.png', import.meta.url).href,
    label: 'Favorit'
  },
  {
    id: 3,
    name: 'Matcha Cloud',
    category: 'Non-Coffee',
    price: 20000,
    description: 'Matcha earthy dengan lapisan susu creamy.',
    image: new URL('../Foto/MATCHA.png', import.meta.url).href
  },
  {
    id: 4,
    name: 'Brownie Mocha',
    category: 'Signature',
    price: 24000,
    description: 'Cokelat pekat bertemu espresso untuk mood yang lebih baik.',
    image: new URL('../Foto/MOCHA BROWNIES.png', import.meta.url).href
  },
  {
    id: 5,
    name: 'Iced Americano',
    category: 'Coffee',
    price: 16000,
    description: 'Espresso dan air dingin, simpel dengan karakter kuat.',
    image: new URL('../Foto/AMERICANO.png', import.meta.url).href
  },
  {
    id: 6,
    name: 'Citrus Tea',
    category: 'Non-Coffee',
    price: 15000,
    description: 'Teh dingin dengan sentuhan citrus yang menyegarkan.',
    image: new URL('../Foto/CITRUS TEA.png', import.meta.url).href
  }
]

function App() {
  const [activeCategory, setActiveCategory] = useState('Semua')
  const [cart, setCart] = useState<Drink[]>([])
  const [notice, setNotice] = useState('')
  const categories = ['Semua', 'Signature', 'Coffee', 'Non-Coffee']
  const visibleDrinks = useMemo(
    () => activeCategory === 'Semua' ? drinks : drinks.filter(drink => drink.category === activeCategory),
    [activeCategory]
  )

  function addToCart(drink: Drink) {
    setCart(current => [...current, drink])
    setNotice(`${drink.name} ditambahkan ke pesanan`)
    window.setTimeout(() => setNotice(''), 2200)
  }

  return (
    <>
      <Header cartCount={cart.length} />
      <main>
        <Hero />
        <MenuSection drinks={visibleDrinks} categories={categories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} onAdd={addToCart} />
        <StorySection />
        <PromoBanner />
      </main>
      <Footer />
      {notice && <div className="toast" role="status">{notice}</div>}
      {cart.length > 0 && <div className="cart-summary"> {cart.length} item di pesanan · Rp{cart.reduce((sum, item) => sum + item.price, 0).toLocaleString('id-ID')}</div>}
    </>
  )
}
export default App