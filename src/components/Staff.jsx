import { useEffect, useRef } from 'react'
import { Factory, VexFlow } from 'vexflow/bravura'

/**
 * Staff – Zeigt eine einzelne Note im Notensystem (VexFlow v5)
 * Props:
 *   note: { note, octave, clef }
 *   keySignature: KEY_SIGNATURES-Eintrag
 *   accidentalMode: 'none' | 'all' | 'key'
 */

let _idCounter = 0
function useStableId() {
  const ref = useRef(null)
  if (ref.current === null) ref.current = `vf-staff-${_idCounter++}`
  return ref.current
}

export default function Staff({ note, keySignature, accidentalMode }) {
  const id = useStableId()

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || !note) return

    while (el.firstChild) el.removeChild(el.firstChild)

    try {
      VexFlow.setFonts('Bravura', 'Academico')

      const vf = new Factory({
        renderer: { elementId: id, width: 300, height: 180 },
      })

      const score = vf.EasyScore()
      const system = vf.System({ x: 10, y: 30, width: 260 })

      const base = note.note.replace('#', '').replace('b', '')
      const isSharp = note.note.includes('#')
      const isFlat  = note.note.includes('b') && note.note !== 'B'
      const acc  = isSharp ? '#' : isFlat ? 'b' : ''
      const noteStr = `${base}${acc}${note.octave}/q`

      const stave = system
        .addStave({
          voices: [score.voice(score.notes(noteStr, { clef: note.clef }), { time: '1/4' })],
        })
        .addClef(note.clef)

      // Tonart-Vorzeichen im Notensystem anzeigen
      if (accidentalMode === 'key' && keySignature?.key && keySignature.key !== 'C') {
        stave.addKeySignature(keySignature.key)
      }

      vf.draw()
    } catch (err) {
      console.error('[Staff] VexFlow error:', err)
    }
  }, [note, keySignature, accidentalMode, id])

  return (
    <div
      id={id}
      style={{ minHeight: 180, background: 'white', borderRadius: 8 }}
    />
  )
}
