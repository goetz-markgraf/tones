import { useState } from 'react'
import { KEY_SIGNATURES } from '../utils/notes'
import './SettingsPanel.css'

/**
 * SettingsPanel – ausklappbares Einstellungs-Panel
 *
 * settings: {
 *   clefMode: 'both' | 'treble' | 'bass'
 *   accidentalMode: 'none' | 'all' | 'key'
 *   keySignature: KEY_SIGNATURES[i] | 'random'
 *   maxLedgerLines: 0..3
 * }
 */
export default function SettingsPanel({ settings, onChange }) {
  const [open, setOpen] = useState(false)

  const set = (key, value) => onChange({ ...settings, [key]: value })

  return (
    <div className="settings-panel">
      <button className="settings-toggle" onClick={() => setOpen(o => !o)}>
        ⚙️ Einstellungen {open ? '▲' : '▼'}
      </button>

      {open && (
        <div className="settings-body">

          {/* Schlüssel */}
          <div className="settings-row">
            <label>Schlüssel</label>
            <div className="btn-group">
              {[
                { value: 'both',   label: 'Beide' },
                { value: 'treble', label: '𝄞 Violinschlüssel' },
                { value: 'bass',   label: '𝄢 Bassschlüssel' },
              ].map(opt => (
                <button
                  key={opt.value}
                  className={settings.clefMode === opt.value ? 'active' : ''}
                  onClick={() => set('clefMode', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Vorzeichen */}
          <div className="settings-row">
            <label>Vorzeichen</label>
            <div className="btn-group">
              {[
                { value: 'none', label: 'Keine' },
                { value: 'all',  label: 'Alle' },
                { value: 'key',  label: 'Tonart' },
              ].map(opt => (
                <button
                  key={opt.value}
                  className={settings.accidentalMode === opt.value ? 'active' : ''}
                  onClick={() => set('accidentalMode', opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tonart (nur bei mode=key) */}
          {settings.accidentalMode === 'key' && (
            <div className="settings-row">
              <label>Tonart</label>
              <div className="key-select-row">
                <select
                  value={settings.keySignature === 'random' ? 'random' : settings.keySignature.key}
                  onChange={e => {
                    const val = e.target.value
                    if (val === 'random') {
                      set('keySignature', 'random')
                    } else {
                      set('keySignature', KEY_SIGNATURES.find(k => k.key === val))
                    }
                  }}
                >
                  <option value="random">🎲 Zufällig</option>
                  {KEY_SIGNATURES.map(k => (
                    <option key={k.key} value={k.key}>{k.name}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Hilfslinien */}
          <div className="settings-row">
            <label>Max. Hilfslinien: <strong>{settings.maxLedgerLines}</strong></label>
            <input
              type="range"
              min={0}
              max={3}
              step={1}
              value={settings.maxLedgerLines}
              onChange={e => set('maxLedgerLines', Number(e.target.value))}
            />
            <div className="slider-labels">
              <span>0</span><span>1</span><span>2</span><span>3</span>
            </div>
          </div>

        </div>
      )}
    </div>
  )
}
