import { useEffect, useRef } from 'react'
import { Factory, VexFlow } from 'vexflow/bravura'

/**
 * Staff – Zeigt eine einzelne Note im Notensystem (VexFlow v5)
 */

// Stabile eindeutige ID, einmalig erzeugt
let _idCounter = 0
function useStableId() {
  const ref = useRef(null)
  if (ref.current === null) {
    ref.current = `vf-staff-${_idCounter++}`
  }
  return ref.current
}

export default function Staff({ note }) {
  const id = useStableId()

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el || !note) return

    // Container leeren
    while (el.firstChild) el.removeChild(el.firstChild)

    try {
      VexFlow.setFonts('Bravura', 'Academico')

      const vf = new Factory({
        renderer: { elementId: id, width: 280, height: 180 },
      })

      const score = vf.EasyScore()
      const system = vf.System({ x: 10, y: 30, width: 240 })

      const base = note.note.replace('#', '')
      const acc  = note.note.includes('#') ? '#' : ''
      const noteStr = `${base}${acc}${note.octave}/q`

      console.log('[Staff] rendering:', noteStr, note.clef, 'into', id)

      system
        .addStave({
          voices: [
            score.voice(score.notes(noteStr, { clef: note.clef }), { time: '1/4' }),
          ],
        })
        .addClef(note.clef)

      vf.draw()
    } catch (err) {
      console.error('[Staff] VexFlow error:', err)
    }
  }, [note, id])

  return (
    <div
      id={id}
      style={{ minHeight: 180, background: 'white', borderRadius: 8 }}
    />
  )
}
