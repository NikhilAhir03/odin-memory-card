function ResultBanner({ result, score, total, repeatedName, onPlayAgain, onNewDogs }) {
  const won = result === 'won'

  return (
    <div className={`banner ${won ? 'banner-won' : 'banner-lost'}`} role="status">
      <div>
        <h2>{won ? 'Perfect memory!' : 'Round over'}</h2>
        <p>
          {won
            ? `You found all ${total} dogs without a single repeat.`
            : `You had already clicked the ${repeatedName}. You remembered ${score} of ${total}.`}
        </p>
      </div>
      <div className="banner-actions">
        <button type="button" className="button button-primary" onClick={onPlayAgain}>
          Play again
        </button>
        <button type="button" className="button" onClick={onNewDogs}>
          New dogs
        </button>
      </div>
    </div>
  )
}

export default ResultBanner
