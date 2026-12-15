import type { Drink } from '../App'
type DrinkCardProps = { drink: Drink; onAdd: (drink: Drink) => void }
export default function DrinkCard({ drink, onAdd }: DrinkCardProps) {
  return (
    <article className="drink-card">
      <div className="drink-image"><img src={drink.image} alt={drink.name}/>{drink.label && <span className="drink-label">{drink.label}</span>}<span className="drink-number">K / {String(drink.id).padStart(2, '0')}</span></div>
      <div className="drink-info"><div><span className="drink-category">{drink.category}</span><h3>{drink.name}</h3></div><strong>Rp{drink.price.toLocaleString('id-ID')}</strong></div>
      <p className="drink-description">{drink.description}</p>
      <button className="add-button" onClick={() => onAdd(drink)}>Tambah ke pesanan <span>＋</span></button>
    </article>
  )
}