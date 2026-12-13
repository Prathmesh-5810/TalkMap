import { useEffect, useRef, useMemo } from 'react'
import {
  Activity,
  Mic,
  Volume2,
  VolumeX,
} from 'lucide-react'
import './AssistantTranscript.css'

export default function AssistantTranscript({
  messages,
  isListening,
  isSpeaking,
  speakingMessageId,
  interimTranscript,
  voiceStatusNote,
  spokenResponsesEnabled,
  onToggleSpokenResponses,
}) {
  const transcriptEndRef = useRef(null)

  // Determine current activity state without calling setState in effect
  const currentActivity = useMemo(() => {
    if (isSpeaking) return 'speaking'
    if (isListening) return 'listening'
    return 'idle'
  }, [isSpeaking, isListening])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isSpeaking])

  // Filter assistant messages for transcript display
  const assistantMessages = messages.filter((msg) => msg.role === 'assistant' && !msg.isNotice)

  // Get the latest assistant message that's currently being spoken
  const currentSpokenMessage = messages.find(
    (msg) => msg.id === speakingMessageId && msg.role === 'assistant'
  )

  return (
    <aside className="glass-panel transcript-panel" aria-label="Assistant transcript">
      <div className="transcript-panel__header">
        <div className="transcript-panel__title-group">
          <span className="transcript-panel__badge">
            <Activity size={14} />
          </span>
          <div>
            <h2 className="transcript-panel__title">Live Transcript</h2>
            <p className="transcript-panel__subtitle">
              {currentActivity === 'speaking'
                ? 'Speaking announcement…'
                : currentActivity === 'listening'
                  ? 'Listening for command…'
                  : 'Awaiting assistant response'}
            </p>
          </div>
        </div>

        <div className="transcript-panel__header-controls">
          <button
            type="button"
            className={`transcript-pill-btn ${spokenResponsesEnabled ? 'is-enabled' : ''}`}
            onClick={onToggleSpokenResponses}
            aria-pressed={spokenResponsesEnabled}
            title={spokenResponsesEnabled ? 'Mute spoken responses' : 'Enable spoken responses'}
          >
            {spokenResponsesEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{spokenResponsesEnabled ? 'Voice On' : 'Muted'}</span>
          </button>
        </div>
      </div>

      {/* Activity Indicator */}
      <div className={`transcript-activity transcript-activity--${currentActivity}`}>
        <div className="transcript-activity__indicator" aria-hidden="true">
          {currentActivity === 'listening' && (
            <div className="transcript-waveform">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          )}
          {currentActivity === 'speaking' && (
            <div className="transcript-pulse-ring">
              <span />
              <span />
              <span />
            </div>
          )}
          {currentActivity === 'idle' && (
            <span className="transcript-idle-dot" aria-hidden="true" />
          )}
        </div>
        <div className="transcript-activity__status">
          <span className="transcript-activity__label">
            {currentActivity === 'listening'
              ? 'Listening'
              : currentActivity === 'speaking'
                ? 'Speaking'
                : 'Idle'}
          </span>
          {interimTranscript && currentActivity === 'listening' && (
            <span className="transcript-activity__interim">“{interimTranscript}”</span>
          )}
          {voiceStatusNote && currentActivity === 'idle' && (
            <span className="transcript-activity__note">{voiceStatusNote}</span>
          )}
        </div>
      </div>

      {/* Current Spoken Message - Prominent Display */}
      {(currentSpokenMessage || (isSpeaking && assistantMessages.length > 0)) && (
        <div className="transcript-current" role="status" aria-live="polite">
          <div className="transcript-current__header">
            <span className="transcript-current__label">Current Announcement</span>
            {isSpeaking && <span className="transcript-current__live">LIVE</span>}
          </div>
          <p className="transcript-current__text">
            {currentSpokenMessage?.text ||
              (isSpeaking && assistantMessages.length > 0
                ? assistantMessages[assistantMessages.length - 1].text
                : '')}
          </p>
        </div>
      )}

      {/* Previous Announcements */}
      <div className="transcript-history" role="log" aria-live="polite">
        {assistantMessages.length === 0 ? (
          <div className="transcript-empty">
            <Mic size={24} className="transcript-empty__icon" />
            <p className="transcript-empty__text">No announcements yet</p>
            <p className="transcript-empty__hint">
              Assistant responses will appear here during navigation
            </p>
          </div>
        ) : (
          assistantMessages
            .slice(0, -1) // Exclude the last one if it's currently being spoken
            .reverse()
            .map((msg) => (
              <div key={msg.id} className="transcript-msg">
                <div className="transcript-msg__meta">
                  <span className="transcript-msg__sender">Navigator</span>
                  <span className="transcript-msg__time">{msg.timestamp}</span>
                </div>
                <p className="transcript-msg__text">{msg.text}</p>
              </div>
            ))
        )}
        <div ref={transcriptEndRef} />
      </div>
    </aside>
  )
}