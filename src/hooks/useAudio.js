import { useCallback, useRef } from 'react'
import * as Tone from 'tone'

/**
 * useAudio – Hook für Klavierton-Wiedergabe via Tone.js
 * Verwendet einen PolySynth mit Piano-ähnlichem Klang
 */
export function useAudio() {
  const synthRef = useRef(null)

  const getSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new Tone.PolySynth(Tone.Synth, {
        oscillator: { type: 'triangle' },
        envelope: {
          attack: 0.02,
          decay: 0.3,
          sustain: 0.4,
          release: 1.2,
        },
        volume: -6,
      }).toDestination()
    }
    return synthRef.current
  }, [])

  const playNote = useCallback(
    async (toneNote) => {
      await Tone.start()
      const synth = getSynth()
      synth.triggerAttackRelease(toneNote, '4n')
    },
    [getSynth]
  )

  return { playNote }
}
