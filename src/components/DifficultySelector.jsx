/**
 * DifficultySelector
 * Props: withAccidentals, onChange
 */
export default function DifficultySelector({ withAccidentals, onChange }) {
  return (
    <div className="difficulty">
      <label>Schwierigkeit:</label>
      <button
        className={!withAccidentals ? 'active' : ''}
        onClick={() => onChange(false)}
      >
        Einfach (nur Stammtöne)
      </button>
      <button
        className={withAccidentals ? 'active' : ''}
        onClick={() => onChange(true)}
      >
        Schwer (mit Vorzeichen)
      </button>
    </div>
  )
}
