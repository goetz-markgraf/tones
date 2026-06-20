/**
 * Stats – Session-Statistik
 * Props: correct, wrong
 */
export default function Stats({ correct, wrong }) {
  const total = correct + wrong
  const rate = total === 0 ? 0 : Math.round((correct / total) * 100)

  return (
    <div className="stats">
      <span className="stat correct">✓ {correct}</span>
      <span className="stat wrong">✗ {wrong}</span>
      <span className="stat rate">{rate}%</span>
    </div>
  )
}
