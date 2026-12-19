import { CheckCircle2, CircleAlert, ShieldCheck, Volume2, X } from 'lucide-react'
import { MAP_LAYERS } from '../data/mapConfig'
import { UiverseSwitch } from './ui/UiverseSwitch'
import { GlassSlider } from './ui/GlassSlider'
import './SettingsModal.css'
import './ui/UiverseSwitch.css'

export default function SettingsModal({
  isOpen,
  onClose,
  unitSystem,
  onChangeUnitSystem,
  spokenResponsesEnabled,
  onToggleSpokenResponses,
  speechRate,
  onChangeSpeechRate,
  activeLayer,
  onChangeLayer,
  speechSupported,
  ttsSupported,
}) {
  if (!isOpen) return null

  return (
    <div
      className="settings-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="settings-modal">
        <div className="settings-modal__header">
          <div>
            <h2 id="settings-modal-title" className="settings-modal__title">
              Settings & Profile
            </h2>
            <p className="settings-modal__subtitle">
              Configure voice feedback, display units, and map preview preferences
            </p>
          </div>
          <button
            type="button"
            className="settings-modal__close"
            onClick={onClose}
            aria-label="Close settings"
          >
            <X size={16} />
          </button>
        </div>

        <div className="settings-modal__body">
          {/* Voice & Audio Settings */}
          <section className="settings-group">
            <h3 className="settings-group__title">
              <Volume2 size={14} />
              <span>Voice & Spoken Output</span>
            </h3>

            <div className="settings-row">
              <div>
                <div className="settings-row__label">Spoken responses</div>
                <div className="settings-row__desc">
                  Read assistant notifications aloud via browser Speech Synthesis
                </div>
              </div>
              <UiverseSwitch
                checked={spokenResponsesEnabled}
                onChange={onToggleSpokenResponses}
              />
            </div>

            <div className="settings-row">
              <div>
                <div className="settings-row__label">Speech rate</div>
                <div className="settings-row__desc">
                  Current speed: {speechRate.toFixed(1)}x
                </div>
              </div>
              <GlassSlider
                value={speechRate}
                min={0.8}
                max={1.4}
                step={0.1}
                onValueChange={onChangeSpeechRate}
                width={140}
                thumbHeight={20}
                height={6}
                scheme="dark"
                activeColor="#2563eb"
                trackColor="rgba(255, 255, 255, 0.1)"
                surface="rgba(16, 24, 40, 0.9)"
              />
            </div>
          </section>

          {/* Navigation Preferences */}
          <section className="settings-group">
            <h3 className="settings-group__title">
              <ShieldCheck size={14} />
              <span>Map & Units</span>
            </h3>

            <div className="settings-row">
              <div>
                <div className="settings-row__label">Distance units</div>
                <div className="settings-row__desc">
                  Displayed across route distance readouts
                </div>
              </div>
              <div className="settings-segmented">
                <button
                  type="button"
                  className={unitSystem === 'km' ? 'is-active' : ''}
                  onClick={() => onChangeUnitSystem('km')}
                >
                  Kilometers
                </button>
                <button
                  type="button"
                  className={unitSystem === 'mi' ? 'is-active' : ''}
                  onClick={() => onChangeUnitSystem('mi')}
                >
                  Miles
                </button>
              </div>
            </div>

            <div className="settings-row">
              <div>
                <div className="settings-row__label">Map preview layer</div>
                <div className="settings-row__desc">
                  Visual style for the interactive map canvas
                </div>
              </div>
              <select
                className="settings-select"
                value={activeLayer}
                onChange={(event) => onChangeLayer(event.target.value)}
                aria-label="Map preview layer"
              >
                {MAP_LAYERS.map((layer) => (
                  <option key={layer.id} value={layer.id}>
                    {layer.label}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Honest Integration Status */}
          <section className="settings-group">
            <h3 className="settings-group__title">Service Status (Frontend Only)</h3>
            <div className="settings-status-grid">
              <div className="settings-status-item">
                {speechSupported ? (
                  <CheckCircle2 size={14} className="status-ok" />
                ) : (
                  <CircleAlert size={14} className="status-warn" />
                )}
                <span>
                  Voice Capture:{' '}
                  {speechSupported
                    ? 'Browser Web Speech API available'
                    : 'Unavailable in this browser'}
                </span>
              </div>

              <div className="settings-status-item">
                {ttsSupported ? (
                  <CheckCircle2 size={14} className="status-ok" />
                ) : (
                  <CircleAlert size={14} className="status-warn" />
                )}
                <span>
                  Speech Synthesis:{' '}
                  {ttsSupported ? 'Browser TTS available' : 'Unavailable'}
                </span>
              </div>

              <div className="settings-status-item">
                <CircleAlert size={14} className="status-warn" />
                <span>Map Tiles: Placeholder mode (no API credentials)</span>
              </div>

              <div className="settings-status-item">
                <CircleAlert size={14} className="status-warn" />
                <span>AI & Routing APIs: Not connected</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}