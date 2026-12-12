function DifficultyPicker({ levels, value, onChange }) {
  return (
    <fieldset className="levels">
      <legend className="visually-hidden">Difficulty</legend>
      {levels.map((level) => (
        <label key={level.count} className={`level${level.count === value ? ' level-active' : ''}`}>
          <input
            type="radio"
            name="difficulty"
            className="visually-hidden"
            checked={level.count === value}
            onChange={() => onChange(level.count)}
          />
          {level.label} <span className="level-count">({level.count})</span>
        </label>
      ))}
    </fieldset>
  )
}

export default DifficultyPicker
