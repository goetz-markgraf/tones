/**
 * notes.js – Notendaten, Mapping und Hilfsfunktionen
 */

export const NATURAL_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B']

// Sharps-Darstellung (für Tonarten mit #)
export const SHARP_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

// Flats-Darstellung (für Tonarten mit b)
export const FLAT_NOTES  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

// ─── Tonarten ────────────────────────────────────────────────────────────────
// notes: welche chromatischen Noten IN dieser Tonart vorkommen (inkl. Vorzeichen)
export const KEY_SIGNATURES = [
  { name: 'C-Dur / a-Moll',   key: 'C',  accidentals: [], useFlats: false },
  { name: 'G-Dur / e-Moll',   key: 'G',  accidentals: ['F#'], useFlats: false },
  { name: 'D-Dur / h-Moll',   key: 'D',  accidentals: ['F#','C#'], useFlats: false },
  { name: 'A-Dur / fis-Moll', key: 'A',  accidentals: ['F#','C#','G#'], useFlats: false },
  { name: 'E-Dur / cis-Moll', key: 'E',  accidentals: ['F#','C#','G#','D#'], useFlats: false },
  { name: 'H-Dur / gis-Moll', key: 'B',  accidentals: ['F#','C#','G#','D#','A#'], useFlats: false },
  { name: 'F-Dur / d-Moll',   key: 'F',  accidentals: ['Bb'], useFlats: true },
  { name: 'B-Dur / g-Moll',   key: 'Bb', accidentals: ['Bb','Eb'], useFlats: true },
  { name: 'Es-Dur / c-Moll',  key: 'Eb', accidentals: ['Bb','Eb','Ab'], useFlats: true },
  { name: 'As-Dur / f-Moll',  key: 'Ab', accidentals: ['Bb','Eb','Ab','Db'], useFlats: true },
]

// ─── Hilfsfunktionen ─────────────────────────────────────────────────────────

// Diatonische Position (C=0, D=1, E=2, F=3, G=4, A=5, B=6)
const DIATONIC = { C: 0, D: 1, E: 2, F: 3, G: 4, A: 5, B: 6 }

function diatonicPos(note, octave) {
  const base = note.replace('#', '').replace('b', '')
  return octave * 7 + (DIATONIC[base] ?? 0)
}

// Violinschlüssel: Linienbereich E4–F5 (diatonisch)
// Bassschlüssel:   Linienbereich G2–A3 (diatonisch)
const TREBLE_STAFF_MIN = diatonicPos('E', 4)
const TREBLE_STAFF_MAX = diatonicPos('F', 5)
const BASS_STAFF_MIN   = diatonicPos('G', 2)
const BASS_STAFF_MAX   = diatonicPos('A', 3)

export function getLedgerLines(note, octave, clef) {
  const pos = diatonicPos(note, octave)
  if (clef === 'treble') {
    if (pos < TREBLE_STAFF_MIN) return Math.ceil((TREBLE_STAFF_MIN - pos) / 2)
    if (pos > TREBLE_STAFF_MAX) return Math.ceil((pos - TREBLE_STAFF_MAX) / 2)
  } else {
    if (pos < BASS_STAFF_MIN) return Math.ceil((BASS_STAFF_MIN - pos) / 2)
    if (pos > BASS_STAFF_MAX) return Math.ceil((pos - BASS_STAFF_MAX) / 2)
  }
  return 0
}

// ─── Klaviatur ────────────────────────────────────────────────────────────────
export function getKeyboardKeys(clef = 'treble') {
  const startOct = clef === 'treble' ? 3 : 2
  const endOct   = clef === 'treble' ? 6 : 5
  const keys = []
  for (let oct = startOct; oct <= endOct; oct++) {
    const notes = oct === endOct ? ['C'] : SHARP_NOTES
    for (const note of notes) {
      keys.push({ note, octave: oct, isBlack: note.includes('#'), id: `${note}${oct}` })
    }
  }
  return keys
}

// ─── Notenbereich ─────────────────────────────────────────────────────────────
/**
 * Gibt alle spielbaren Noten zurück:
 * - accidentalMode: 'none' | 'all' | 'key'
 * - keySignature: KEY_SIGNATURES-Eintrag
 * - maxLedgerLines: 0..3
 *
 * Noten werden in der jeweils passenden Schreibweise zurückgegeben
 * (Sharp für #-Tonarten, Flat für b-Tonarten).
 * Die `id` ist immer in Sharp-Schreibweise (für Klaviatur-Matching).
 */
export function getNoteRange(clef, accidentalMode, keySignature, maxLedgerLines) {
  const startOct = clef === 'treble' ? 3 : 2
  const endOct   = clef === 'treble' ? 6 : 5
  const keyboardStartOct = startOct
  const keyboardEndOct   = endOct

  const useFlats = keySignature?.useFlats ?? false
  const chromatic = useFlats ? FLAT_NOTES : SHARP_NOTES

  let allowedChromatic
  if (accidentalMode === 'none') {
    // Nur Stammtöne (keine #/b)
    allowedChromatic = NATURAL_NOTES
  } else if (accidentalMode === 'all') {
    // Alle 12 Halbtöne – schwarze Tasten in beiden Schreibweisen anbieten
    allowedChromatic = [
      'C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'
    ]
  } else {
    // 'key': Stammtöne + Vorzeichen der Tonart
    const acc = keySignature?.accidentals ?? []
    allowedChromatic = chromatic.filter(n => {
      if (!n.includes('#') && !n.includes('b')) return true // Stammton
      return acc.includes(n)
    })
  }

  const result = []
  for (let oct = startOct; oct <= endOct; oct++) {
    for (const note of allowedChromatic) {
      const baseNote = note.replace('#','').replace('b','')
      // Letzte Oktave: nur reines C erlaubt (keine Vorzeichen, kein anderer Ton)
      if (oct === endOct && note !== 'C') continue
      const ledger = getLedgerLines(note, oct, clef)
      if (ledger > maxLedgerLines) continue

      // id immer als Sharp-Schreibweise (für Klaviatur-Matching)
      const sharpNote = toSharp(note)
      result.push({ note, octave: oct, id: `${sharpNote}${oct}` })
    }
  }
  return result
}

/** Konvertiert Flat-Note in Sharp-Äquivalent für Klaviatur-ID */
export function toSharp(note) {
  const flatToSharp = {
    'Db': 'C#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Bb': 'A#',
  }
  return flatToSharp[note] ?? note
}

export function getRandomNote(clef, accidentalMode, keySignature, maxLedgerLines) {
  const range = getNoteRange(clef, accidentalMode, keySignature, maxLedgerLines)
  if (range.length === 0) return { note: 'C', octave: clef === 'treble' ? 4 : 3, id: 'C4' }
  return range[Math.floor(Math.random() * range.length)]
}

export function getRandomClef(clefMode) {
  if (clefMode === 'treble') return 'treble'
  if (clefMode === 'bass') return 'bass'
  return Math.random() < 0.5 ? 'treble' : 'bass'
}

export function toToneNote(note, octave) {
  // Tone.js versteht Bb, Eb etc. direkt
  return `${note}${octave}`
}

export const NOTE_DISPLAY_NAMES = {
  C: 'C', 'C#': 'Cis', 'Db': 'Des',
  D: 'D', 'D#': 'Dis', 'Eb': 'Es',
  E: 'E',
  F: 'F', 'F#': 'Fis', 'Gb': 'Ges',
  G: 'G', 'G#': 'Gis', 'Ab': 'As',
  A: 'A', 'A#': 'Ais', 'Bb': 'B',
  B: 'H',
}
