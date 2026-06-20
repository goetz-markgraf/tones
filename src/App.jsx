import { useState, useEffect, useCallback } from 'react'
import Staff from './components/Staff'
import Keyboard from './components/Keyboard'
import Stats from './components/Stats'
import DifficultySelector from './components/DifficultySelector'
import { useAudio } from './hooks/useAudio'
import { useNoteGenerator } from './hooks/useNoteGenerator'
import { toToneNote, NOTE_DISPLAY_NAMES } from './utils/notes'
import './App.css'

const FEEDBACK_DELAY = 2000

export default function App() {
  const [withAccidentals, setWithAccidentals] = useState(false)
  const [stats, setStats] = useState({ correct: 0, wrong: 0 })
  const [feedback, setFeedback] = useState(null) // { correct, guess, isCorrect }
  const [disabled, setDisabled] = useState(false)

  const { current: currentNote, next: nextNote } = useNoteGenerator(withAccidentals)
  const { playNote } = useAudio()

  const handleKeyPress = useCallback(
    async (keyId) => {
      if (disabled) return
      const correctId = currentNote.id

      setDisabled(true)

      if (keyId === correctId) {
        // Richtig
        setFeedback({ correct: correctId, guess: keyId, isCorrect: true })
        setStats((s) => ({ ...s, correct: s.correct + 1 }))
        await playNote(toToneNote(currentNote.note, currentNote.octave))
      } else {
        // Falsch
        setFeedback({ correct: correctId, guess: keyId, isCorrect: false })
        setStats((s) => ({ ...s, wrong: s.wrong + 1 }))
      }

      setTimeout(() => {
        setFeedback(null)
        setDisabled(false)
        nextNote()
      }, FEEDBACK_DELAY)
    },
    [disabled, currentNote, playNote, nextNote]
  )

  // Schwierigkeit geändert → neue Note
  const handleDifficultyChange = useCallback(
    (val) => {
      setWithAccidentals(val)
      setFeedback(null)
      setDisabled(false)
    },
    []
  )

  const clefLabel = currentNote.clef === 'treble' ? 'Violinschlüssel' : 'Bassschlüssel'
  const noteName = NOTE_DISPLAY_NAMES[currentNote.note] || currentNote.note

  return (
    <div className="app">
      <h1>🎹 Tones – Vom-Blatt-Lesen</h1>

      <DifficultySelector withAccidentals={withAccidentals} onChange={handleDifficultyChange} />

      <Stats correct={stats.correct} wrong={stats.wrong} />

      <div className="staff-area">
        <p className="clef-label">{clefLabel}</p>
        <Staff note={currentNote} />
        {feedback && (
          <div className={`feedback-msg ${feedback.isCorrect ? 'ok' : 'fail'}`}>
            {feedback.isCorrect
              ? `✓ Richtig! ${noteName}${currentNote.octave}`
              : `✗ Falsch! Richtig wäre: ${noteName}${currentNote.octave}`}
          </div>
        )}
      </div>

      <Keyboard
        clef={currentNote.clef}
        onKeyPress={handleKeyPress}
        feedback={feedback ? { correct: feedback.correct, guess: feedback.guess } : null}
        disabled={disabled}
      />
    </div>
  )
}
