import { useState, useCallback, useEffect } from 'react'
import Staff from './components/Staff'
import Keyboard from './components/Keyboard'
import Stats from './components/Stats'
import SettingsPanel from './components/SettingsPanel'
import { useAudio } from './hooks/useAudio'
import { useNoteGenerator } from './hooks/useNoteGenerator'
import { toToneNote, NOTE_DISPLAY_NAMES, KEY_SIGNATURES } from './utils/notes'
import './App.css'

const FEEDBACK_DELAY = 2000

const DEFAULT_SETTINGS = {
  clefMode: 'both',          // 'both' | 'treble' | 'bass'
  accidentalMode: 'none',    // 'none' | 'all' | 'key'
  keySignature: KEY_SIGNATURES[0], // C-Dur oder 'random'
  maxLedgerLines: 1,
}

// Löst 'random'-Tonart zu einer konkreten auf
function resolveKeySignature(ks) {
  if (ks === 'random') {
    return KEY_SIGNATURES[Math.floor(Math.random() * KEY_SIGNATURES.length)]
  }
  return ks
}

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [resolvedKey, setResolvedKey] = useState(KEY_SIGNATURES[0])
  const [stats, setStats] = useState({ correct: 0, wrong: 0 })
  const [feedback, setFeedback] = useState(null)
  const [disabled, setDisabled] = useState(false)

  // Wenn Tonart auf 'random' gesetzt → einmal auflösen
  useEffect(() => {
    setResolvedKey(resolveKeySignature(settings.keySignature))
  }, [settings.keySignature])

  const noteSettings = {
    clefMode: settings.clefMode,
    accidentalMode: settings.accidentalMode,
    keySignature: resolvedKey,
    maxLedgerLines: settings.maxLedgerLines,
  }

  const { current: currentNote, next: nextNote } = useNoteGenerator(noteSettings)
  const { playNote } = useAudio()

  const handleKeyPress = useCallback(
    async (keyId) => {
      if (disabled) return
      const correctId = currentNote.id
      setDisabled(true)

      if (keyId === correctId) {
        setFeedback({ correct: correctId, guess: keyId, isCorrect: true })
        setStats(s => ({ ...s, correct: s.correct + 1 }))
        await playNote(toToneNote(currentNote.note, currentNote.octave))
      } else {
        setFeedback({ correct: correctId, guess: keyId, isCorrect: false })
        setStats(s => ({ ...s, wrong: s.wrong + 1 }))
      }

      setTimeout(() => {
        setFeedback(null)
        setDisabled(false)
        // Bei random-Tonart neue auflösen
        if (settings.keySignature === 'random') {
          setResolvedKey(resolveKeySignature('random'))
        }
        nextNote()
      }, FEEDBACK_DELAY)
    },
    [disabled, currentNote, playNote, nextNote, settings.keySignature]
  )

  const handleSettingsChange = useCallback((newSettings) => {
    setSettings(newSettings)
    setFeedback(null)
    setDisabled(false)
  }, [])

  const clefLabel = currentNote.clef === 'treble' ? 'Violinschlüssel' : 'Bassschlüssel'
  const noteName = NOTE_DISPLAY_NAMES[currentNote.note] || currentNote.note

  return (
    <div className="app">
      <h1>🎹 Tones – Vom-Blatt-Lesen</h1>

      <SettingsPanel settings={settings} onChange={handleSettingsChange} />

      <Stats correct={stats.correct} wrong={stats.wrong} />

      <div className="staff-area">
        <p className="clef-label">{clefLabel}</p>
        <Staff note={currentNote} keySignature={resolvedKey} accidentalMode={settings.accidentalMode} />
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
