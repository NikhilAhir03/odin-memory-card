function Scoreboard({ score, best, total }) {
  return (
    <dl className="scoreboard" aria-label="Scoreboard">
      <div className="scoreboard-item">
        <dt>Score</dt>
        <dd data-testid="score">
          {score}
          <span className="scoreboard-total"> / {total}</span>
        </dd>
      </div>
      <div className="scoreboard-item">
        <dt>Best score</dt>
        <dd data-testid="best">{best}</dd>
      </div>
    </dl>
  )
}

export default Scoreboard
