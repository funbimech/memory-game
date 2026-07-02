import Card from '../Card/card.component.jsx'
import './card-list.styles.css'

const CardList = (props) => {
  const { monsters, onCardClick } = props

  return (
    <div className="card-list">
      {monsters.map((monster) => (
        <Card key={monster.id} monster={monster} onClick={onCardClick} />
      ))}
    </div>
  )
}

export default CardList;