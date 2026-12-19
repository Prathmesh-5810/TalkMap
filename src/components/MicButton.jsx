import { Loader2, X } from 'lucide-react'
import { MicIcon } from './icons/MicIcon'
import './MicButton.css'

export default function MicButton({
  isListening,
  isSpeaking,
  isProcessing,
  onToggleListening,
  onStopSpeaking,
  disabled,
}) {
  // Determine visual state
  const isActive = isListening || isSpeaking || isProcessing
  const showStopIcon = isSpeaking
  const showProcessing = isProcessing && !isListening && !isSpeaking

  return (
    <button
      type="button"
      className={`mic-btn ${isActive ? 'is-active' : ''} ${isListening ? 'is-listening' : ''} ${isSpeaking ? 'is-speaking' : ''} ${isProcessing ? 'is-processing' : ''}`}
      onClick={isSpeaking ? onStopSpeaking : onToggleListening}
      disabled={disabled}
      aria-pressed={isListening || isSpeaking}
      aria-label={
        isSpeaking
          ? 'Stop speaking'
          : isListening
            ? 'Stop listening'
            : 'Start voice command'
      }
    >
      {/* Outer pulse rings - only when listening */}
      {isListening && (
        <>
          <span className="mic-btn__ring mic-btn__ring--1" aria-hidden="true" />
          <span className="mic-btn__ring mic-btn__ring--2" aria-hidden="true" />
          <span className="mic-btn__ring mic-btn__ring--3" aria-hidden="true" />
        </>
      )}

      {/* Speaking pulse rings */}
      {isSpeaking && (
        <>
          <span className="mic-btn__speak-ring mic-btn__speak-ring--1" aria-hidden="true" />
          <span className="mic-btn__speak-ring mic-btn__speak-ring--2" aria-hidden="true" />
        </>
      )}

      {/* Main button */}
      <span className="mic-btn__core">
        {showProcessing ? (
          <Loader2 size={28} className="mic-btn__spinner" aria-hidden="true" />
        ) : showStopIcon ? (
          <X size={28} className="mic-btn__stop-icon" aria-hidden="true" />
        ) : (
          <MicIcon size={28} className="mic-btn__icon" aria-hidden="true" />
        )}
      </span>

      {/* Status indicator dot */}
      <span className="mic-btn__status-dot" aria-hidden="true" />
    </button>
  )
}