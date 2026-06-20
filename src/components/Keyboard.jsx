import { getKeyboardKeys } from '../utils/notes'
import './Keyboard.css'

/**
 * Keyboard – 3-Oktaven-Klaviatur
 * treble: C3–C6 | bass: C2–C5
 * Props:
 *   clef: 'treble' | 'bass'
 *   onKeyPress: (keyId) => void
 *   feedback: { correct: 'C4', guess: 'D4' } | null
 *   disabled: bool
 */
export default function Keyboard({ clef = 'treble', onKeyPress, feedback, disabled }) {
  const keys = getKeyboardKeys(clef)

  const getKeyClass = (key) => {
    const classes = ['key', key.isBlack ? 'black' : 'white']
    if (feedback) {
      if (key.id === feedback.correct) classes.push('correct')
      else if (key.id === feedback.guess && feedback.guess !== feedback.correct)
        classes.push('wrong')
    }
    if (disabled) classes.push('disabled')
    return classes.join(' ')
  }

  return (
    <div className="keyboard-wrapper">
      <div className="keyboard">
        {keys.map((key) => (
          <button
            key={key.id}
            className={getKeyClass(key)}
            onClick={() => !disabled && onKeyPress(key.id)}
            aria-label={key.id}
            title={key.id}
          />
        ))}
      </div>
    </div>
  )
}
