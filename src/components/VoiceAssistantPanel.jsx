import { useEffect, useRef, useState } from 'react'
import {
  AudioLines,
  Play,
  Send,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { MicIcon } from './icons/MicIcon'
import { MicOffIcon } from './icons/MicOffIcon'
import { EXAMPLE_VOICE_PROMPTS } from '../data/mapConfig'
import './VoiceAssistantPanel.css'

export default function VoiceAssistantPanel({
  messages,
  isListening,
  isSpeaking,
  speakingMessageId,
  interimTranscript,
  voiceStatusNote,
  spokenResponsesEnabled,
  onToggleSpokenResponses,
  onToggleListening,
  onSubmitCommand,
  onSpeakMessage,
  onStopSpeaking,
  onClearHistory,
}) {
  const [textInput, setTextInput] = useState('')
  const historyEndRef = useRef(null)

  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isListening])

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!textInput.trim()) return
    onSubmitCommand(textInput, 'text')
    setTextInput('')
  }

  return (
    <aside className="glass-panel voice-panel" aria-label="Voice assistant">
      <div className="voice-panel__header">
        <div className="voice-panel__title-group">
          <span className="voice-panel__badge">
            <AudioLines size={14} />
          </span>
          <div>
            <h2 className="voice-panel__title">Voice Assistant</h2>
            <p className="voice-panel__subtitle">
              {isListening
                ? 'Listening for navigation command'
                : isSpeaking
                  ? 'Speaking response...'
                  : 'Frontend preview • AI offline'}
            </p>
          </div>
        </div>

        <div className="voice-panel__header-controls">
          <button
            type="button"
            className={`voice-pill-btn ${
              spokenResponsesEnabled ? 'is-enabled' : ''
            }`}
            onClick={onToggleSpokenResponses}
            aria-pressed={spokenResponsesEnabled}
            title={
              spokenResponsesEnabled
                ? 'Mute spoken responses'
                : 'Enable spoken responses'
            }
          >
            {spokenResponsesEnabled ? (
              <Volume2 size={14} />
            ) : (
              <VolumeX size={14} />
            )}
            <span>{spokenResponsesEnabled ? 'Voice On' : 'Muted'}</span>
          </button>

          {isSpeaking && (
            <button
              type="button"
              className="voice-icon-btn voice-icon-btn--stop"
              onClick={onStopSpeaking}
              aria-label="Stop spoken response"
              title="Stop speaking"
            >
              <Square size={12} fill="currentColor" />
            </button>
          )}

          <button
            type="button"
            className="voice-icon-btn"
            onClick={onClearHistory}
            aria-label="Clear conversation history"
            title="Clear history"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Prominent Voice Trigger & Listening State */}
      <div className="voice-stage">
        <div className={`voice-mic-wrap ${isListening ? 'is-listening' : ''}`}>
          <span className="voice-mic-ring voice-mic-ring--outer" aria-hidden="true" />
          <span className="voice-mic-ring voice-mic-ring--inner" aria-hidden="true" />
          <button
            type="button"
            className={`voice-mic-btn ${isListening ? 'is-listening' : ''}`}
            onClick={onToggleListening}
            aria-pressed={isListening}
            aria-label={isListening ? 'Stop listening' : 'Start voice command'}
          >
            {isListening ? <MicOffIcon size={22} /> : <MicIcon size={22} />}
          </button>
        </div>

        <div className="voice-stage__status">
          {isListening ? (
            <div className="voice-waveform" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          ) : null}

          <p className="voice-stage__hint">
            {interimTranscript
              ? `“${interimTranscript}”`
              : voiceStatusNote ||
                (isListening
                  ? 'Listening… click microphone again to stop'
                  : 'Tap the microphone to speak or type below')}
          </p>
        </div>
      </div>

      {/* Conversation History */}
      <div className="voice-history" role="log" aria-live="polite">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`voice-msg voice-msg--${msg.role} ${
              msg.isNotice ? 'is-notice' : ''
            }`}
          >
            <div className="voice-msg__meta">
              <span className="voice-msg__sender">
                {msg.role === 'user' ? 'You' : 'TalkMap'}
              </span>
              <span className="voice-msg__time">
                {msg.source === 'voice' ? 'Voice • ' : ''}
                {msg.timestamp}
              </span>
            </div>
            <p className="voice-msg__text">{msg.text}</p>
            {msg.role === 'assistant' && spokenResponsesEnabled && (
              <div className="voice-msg__actions">
                <button
                  type="button"
                  className="voice-replay-btn"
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
        ))}
        <div ref={historyEndRef} />
      </div>

      {/* Example Prompts */}
      <div className="voice-examples">
        <div className="voice-examples__label">
          <Sparkles size={12} />
          <span>Try a command</span>
        </div>
        <div className="voice-examples__list">
          {EXAMPLE_VOICE_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="voice-example-chip"
              onClick={() => onSubmitCommand(prompt, 'text')}
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Text Input Alternative */}
      <form className="voice-composer" onSubmit={handleSubmit}>
        <input
          type="text"
          className="voice-composer__input"
          value={textInput}
          onChange={(event) => setTextInput(event.target.value)}
          placeholder="Type a navigation command..."
          aria-label="Type a navigation command"
        />
        <button
          type="submit"
          className="voice-composer__send"
          disabled={!textInput.trim()}
          aria-label="Send command"
        >
          <Send size={15} />
        </button>
      </form>
    </aside>
  )
}
