import type { Drink } from '../App'
import SectionHeading from './SectionHeading'
import DrinkCard from './DrinkCard'
type MenuSectionProps = { drinks: Drink[]; categories: string[]; activeCategory: string; onCategoryChange: (category: string) => void; onAdd: (drink: Drink) => void }
export default function MenuSection({ drinks, categories, activeCategory, onCategoryChange, onAdd }: MenuSectionProps) {
  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="menu-top"><SectionHeading kicker="A LITTLE SOMETHING FOR YOU" title="Dari yang klasik sampai yang unik." detail="Temukan minuman yang pas untuk menemani harimu."/><span className="menu-aside">OUR MENU<br/>2026 COLLECTION</span></div>
        <div className="menu-toolbar"><div className="filters">{categories.map(category => <button key={category} onClick={() => onCategoryChange(category)} className={activeCategory === category ? 'filter active' : 'filter'}>{category}</button>)}</div><span>{drinks.length.toString().padStart(2, '0')} MENU DITAMPILKAN</span></div>
        <div className="drink-grid">{drinks.map(drink => <DrinkCard key={drink.id} drink={drink} onAdd={onAdd}/>)}</div>
      </div>
    </section>
  )
}