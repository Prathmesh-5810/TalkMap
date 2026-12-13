import { useEffect, useRef } from 'react'
import {
  AudioLines,
  Play,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react'
import './ConversationHistory.css'

export default function ConversationHistory({
  messages,
  isListening,
  isSpeaking,
  speakingMessageId,
  spokenResponsesEnabled,
  onToggleSpokenResponses,
  onSpeakMessage,
  onStopSpeaking,
  onClearHistory,
}) {
  const historyEndRef = useRef(null)

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isListening])

  return (
    <aside className="glass-panel history-panel" aria-label="Conversation history">
      <div className="history-panel__header">
        <div className="history-panel__title-group">
          <span className="history-panel__badge">
            <AudioLines size={14} />
          </span>
          <div>
            <h2 className="history-panel__title">Conversation</h2>
            <p className="history-panel__subtitle">
              {isListening
                ? 'Listening…'
                : isSpeaking
                  ? 'Speaking…'
                  : 'Voice assistant ready'}
            </p>
          </div>
        </div>

        <div className="history-panel__header-controls">
          <button
            type="button"
            className={`history-pill-btn ${spokenResponsesEnabled ? 'is-enabled' : ''}`}
            onClick={onToggleSpokenResponses}
            aria-pressed={spokenResponsesEnabled}
            title={spokenResponsesEnabled ? 'Mute spoken responses' : 'Enable spoken responses'}
          >
            {spokenResponsesEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span>{spokenResponsesEnabled ? 'Voice On' : 'Muted'}</span>
          </button>

          {isSpeaking && (
            <button
              type="button"
              className="history-icon-btn history-icon-btn--stop"
              onClick={onStopSpeaking}
              aria-label="Stop spoken response"
              title="Stop speaking"
            >
              <Square size={12} fill="currentColor" />
            </button>
          )}

          <button
            type="button"
            className="history-icon-btn"
            onClick={onClearHistory}
            aria-label="Clear conversation history"
            title="Clear history"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Conversation History - Only transcripts and saved chat history */}
      <div className="history-conversation" role="log" aria-live="polite">
        {messages.length === 0 ? (
          <div className="history-empty">
            <p className="history-empty__text">No conversation yet</p>
            <p className="history-empty__hint">Start by tapping the microphone</p>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`history-msg history-msg--${msg.role} ${msg.isNotice ? 'is-notice' : ''}`}
            >
              <div className="history-msg__meta">
                <span className="history-msg__sender">
                  {msg.role === 'user' ? 'You' : 'TalkMap'}
                </span>
                <span className="history-msg__time">
                  {msg.source === 'voice' ? 'Voice • ' : ''}
                  {msg.timestamp}
                </span>
              </div>
              <p className="history-msg__text">{msg.text}</p>
              {msg.role === 'assistant' && spokenResponsesEnabled && (
                <div className="history-msg__actions">
                  <button
                    type="button"
                    className="history-replay-btn"
                    onClick={() =>
                      speakingMessageId === msg.id
                        ? onStopSpeaking()
                        : onSpeakMessage(msg.text, msg.id)
                    }
                  >
                    {speakingMessageId === msg.id ? (
                      <>
                        <Square size={11} fill="currentColor" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Play size={11} />
                        <span>Speak</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          ))
        )}
        <div ref={historyEndRef} />
      </div>
    </aside>
  )
}