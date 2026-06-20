/**
 * notes.js
 * Notendaten, Mapping und Hilfsfunktionen für den Tones-Trainer
 *
 * Klaviaturumfang: C2–C5 (3 Oktaven, 37 Tasten)
 * Violinschlüssel-Noten: C4–C6
 * Bassschlüssel-Noten:   C2–C4
 */

// Alle Stammtöne (deutsch)
export const NATURAL_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// Alle 12 Halbtöne (in VexFlow/Tone.js-Schreibweise)
// Sharps-Variante
export const ALL_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// Klaviaturumfang: C2 bis C5 (37 Tasten)
export const KEYBOARD_START_OCTAVE = 2
export const KEYBOARD_END_OCTAVE = 5 // inklusiv C5

/**
 * Gibt alle Klaviertasten für einen bestimmten Schlüssel zurück
 * treble: C3–C6 (37 Tasten)
 * bass:   C2–C5 (37 Tasten)
 */
export function getKeyboardKeys(clef = 'treble') {
  const startOct = clef === 'treble' ? 3 : 2
  const endOct   = clef === 'treble' ? 6 : 5
  const keys = []
  for (let oct = startOct; oct <= endOct; oct++) {
    const notes = oct === endOct ? ['C'] : ALL_NOTES
    for (const note of notes) {
      keys.push({
        note,
        octave: oct,
        isBlack: note.includes('#'),
        id: `${note}${oct}`,
      })
    }
  }
  return keys
}

/**
 * Violinschlüssel: C3–C6
 * Bassschlüssel:   C2–C5
 */
export function getNoteRange(clef, withAccidentals) {
  const notes = withAccidentals ? ALL_NOTES : NATURAL_NOTES
  const result = []

  const startOct = clef === 'treble' ? 3 : 2
  const endOct = clef === 'treble' ? 6 : 5

  for (let oct = startOct; oct <= endOct; oct++) {
    for (const note of notes) {
      // Nur bis C (inklusiv) der letzten Oktave
      if (oct === endOct && note !== 'C') continue
      result.push({ note, octave: oct, id: `${note}${oct}` })
    }
  }
  return result
}

/**
 * Gibt eine zufällige Note aus dem Bereich zurück
 */
export function getRandomNote(clef, withAccidentals) {
  const range = getNoteRange(clef, withAccidentals)
  return range[Math.floor(Math.random() * range.length)]
}

/**
 * Zufällig Violinschlüssel oder Bassschlüssel
 */
export function getRandomClef() {
  return Math.random() < 0.5 ? 'treble' : 'bass'
}

/**
 * Konvertiert eine Note in Tone.js-Format
 * Tone.js: 'C4', 'C#4', etc. – passt bereits zu unserem Format
 */
export function toToneNote(note, octave) {
  return `${note}${octave}`
}

/**
 * Konvertiert eine Note in VexFlow-Schlüssel-Format
 * VexFlow erwartet z.B. 'c/4', 'c#/4', 'd/4'
 */
export function toVexNote(note, octave) {
  const base = note.replace('#', '').toLowerCase()
  const accidental = note.includes('#') ? '#' : ''
  return { key: `${base}${accidental}/${octave}`, accidental: accidental || null }
}

/**
 * Deutsche Notenbezeichnung für Anzeige
 */
export const NOTE_DISPLAY_NAMES = {
  C: 'C',
  'C#': 'Cis',
  D: 'D',
  'D#': 'Dis',
  E: 'E',
  F: 'F',
  'F#': 'Fis',
  G: 'G',
  'G#': 'Gis',
  A: 'A',
  'A#': 'Ais',
  B: 'H',
}
