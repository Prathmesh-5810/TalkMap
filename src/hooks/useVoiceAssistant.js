import { useCallback, useEffect, useRef, useState } from 'react'

function formatTimestamp(date = new Date()) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null
  return window.SpeechRecognition || window.webkitSpeechRecognition || null
}

/**
 * Coordinates voice capture (Web Speech API when supported), text command input,
 * spoken-response synthesis, and honest frontend-preview assistant messages.
 */
export function useVoiceAssistant({
  spokenResponsesEnabled,
  speechRate = 1,
  onApplyLocalIntent,
}) {
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [interimTranscript, setInterimTranscript] = useState('')
  const [voiceStatusNote, setVoiceStatusNote] = useState('')
  const [speakingMessageId, setSpeakingMessageId] = useState(null)
  const [messages, setMessages] = useState([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'TalkMap voice interface is ready. Tap the microphone and speak naturally.',
      timestamp: formatTimestamp(),
      isNotice: true,
    },
  ])

  const recognitionRef = useRef(null)
  const speechSupported = Boolean(getSpeechRecognitionCtor())
  const ttsSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  const stopSpeaking = useCallback(() => {
    if (ttsSupported) {
      window.speechSynthesis.cancel()
    }
    setIsSpeaking(false)
    setSpeakingMessageId(null)
  }, [ttsSupported])

  const speakText = useCallback(
    (text, messageId = null) => {
      if (!ttsSupported || !spokenResponsesEnabled) return

      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = speechRate
      utterance.onstart = () => {
        setIsSpeaking(true)
        setSpeakingMessageId(messageId)
      }
      utterance.onend = () => {
        setIsSpeaking(false)
        setSpeakingMessageId(null)
      }
      utterance.onerror = () => {
        setIsSpeaking(false)
        setSpeakingMessageId(null)
      }

      window.speechSynthesis.speak(utterance)
    },
    [ttsSupported, spokenResponsesEnabled, speechRate]
  )

  useEffect(() => {
    if (!spokenResponsesEnabled && ttsSupported) {
      window.speechSynthesis.cancel()
    }
  }, [spokenResponsesEnabled, ttsSupported])

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort()
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  const submitCommand = useCallback(
    (rawText, source = 'text') => {
      const cleaned = rawText.trim()
      if (!cleaned) return

      const userMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: 'user',
        text: cleaned,
        source,
        timestamp: formatTimestamp(),
      }

      const localEffect = onApplyLocalIntent ? onApplyLocalIntent(cleaned) : null
      const replyText = localEffect
        ? `${localEffect} Live AI assistant and navigation APIs are not connected in this frontend preview.`
        : `Captured command: "${cleaned}". Live AI assistant and navigation APIs are not connected in this frontend preview.`

      const assistantId = `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
      const assistantMessage = {
        id: assistantId,
        role: 'assistant',
        text: replyText,
        timestamp: formatTimestamp(),
        isNotice: true,
      }

      setMessages((prev) => [...prev, userMessage, assistantMessage])
      setVoiceStatusNote('')

      if (spokenResponsesEnabled) {
        speakText(replyText, assistantId)
      }
    },
    [onApplyLocalIntent, spokenResponsesEnabled, speakText]
  )

  const toggleListening = useCallback(() => {
    const SpeechRecognitionCtor = getSpeechRecognitionCtor()

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
      setIsListening(false)
      setInterimTranscript('')
      return
    }

    if (!SpeechRecognitionCtor) {
      setIsListening(true)
      setVoiceStatusNote(
        'Web Speech API is unavailable in this browser. Type a command or select an example prompt.'
      )
      return
    }

    try {
      const recognition = new SpeechRecognitionCtor()
      recognition.lang = 'en-US'
      recognition.interimResults = true
      recognition.maxAlternatives = 1

      recognition.onstart = () => {
        setIsListening(true)
        setVoiceStatusNote('Listening for your voice command...')
      }

      recognition.onresult = (event) => {
        let interim = ''
        let finalText = ''

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0].transcript
          if (event.results[i].isFinal) {
            finalText += transcript
          } else {
            interim += transcript
          }
        }

        setInterimTranscript(interim)
        if (finalText.trim()) {
          setInterimTranscript('')
          setIsListening(false)
          submitCommand(finalText, 'voice')
        }
      }

      recognition.onerror = (event) => {
        setIsListening(false)
        setInterimTranscript('')
        if (event.error === 'not-allowed') {
          setVoiceStatusNote('Microphone permission denied. Use text input or example prompts.')
        } else if (event.error === 'no-speech') {
          setVoiceStatusNote('No speech detected. Try again or type a command.')
        } else {
          setVoiceStatusNote(`Voice capture unavailable (${event.error}). Use text input instead.`)
        }
      }

      recognition.onend = () => {
        setIsListening(false)
        setInterimTranscript('')
      }

      recognitionRef.current = recognition
      recognition.start()
    } catch {
      setIsListening(false)
      setVoiceStatusNote('Could not start voice capture. Please use text input.')
    }
  }, [isListening, submitCommand])

  const clearHistory = useCallback(() => {
    stopSpeaking()
    setMessages([
      {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        text: 'TalkMap voice interface is ready. Tap the microphone and speak naturally.',
        timestamp: formatTimestamp(),
        isNotice: true,
      },
    ])
  }, [stopSpeaking])

  return {
    messages,
    isListening,
    isSpeaking: spokenResponsesEnabled && isSpeaking,
    speakingMessageId: spokenResponsesEnabled ? speakingMessageId : null,
    interimTranscript,
    voiceStatusNote,
    speechSupported,
    ttsSupported,
    toggleListening,
    submitCommand,
    speakText,
    stopSpeaking,
    clearHistory,
  }
}
