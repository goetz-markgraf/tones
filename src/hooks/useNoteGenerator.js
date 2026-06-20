import { useState, useCallback } from 'react'
import { getRandomNote, getRandomClef } from '../utils/notes'

/**
 * useNoteGenerator – Hook für zufällige Notengenerierung
 */
export function useNoteGenerator(withAccidentals) {
  const generateNext = useCallback(() => {
    const clef = getRandomClef()
    const note = getRandomNote(clef, withAccidentals)
    return { clef, ...note }
  }, [withAccidentals])

  const [current, setCurrent] = useState(() => generateNext())

  const next = useCallback(() => {
    setCurrent(generateNext())
  }, [generateNext])

  return { current, next }
}
