function Card({ dog, disabled, highlighted, onClick }) {
  return (
    <button
      type="button"
      className={`card${highlighted ? ' card-highlighted' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      <img className="card-image" src={dog.image} alt="" draggable="false" />
      <span className="card-name">{dog.name}</span>
    </button>
  )
}

export default Card
