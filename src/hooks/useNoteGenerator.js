import { useState, useCallback } from 'react'
import { getRandomNote, getRandomClef } from '../utils/notes'

/**
 * useNoteGenerator
 * settings: { clefMode, accidentalMode, keySignature, maxLedgerLines }
 */
export function useNoteGenerator(settings) {
  const { clefMode, accidentalMode, keySignature, maxLedgerLines } = settings

  const generateNext = useCallback(() => {
    const clef = getRandomClef(clefMode)
    const note = getRandomNote(clef, accidentalMode, keySignature, maxLedgerLines)
    return { clef, ...note }
  }, [clefMode, accidentalMode, keySignature, maxLedgerLines])

  const [current, setCurrent] = useState(() => generateNext())

  const next = useCallback(() => {
    setCurrent(generateNext())
  }, [generateNext])

  return { current, next }
}
