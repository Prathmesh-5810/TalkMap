import { useCallback, useEffect, useRef, useState } from 'react'
import { Map, Route } from 'lucide-react'
import MapViewport from './components/MapViewport'
import ConversationHistory from './components/ConversationHistory'
import AssistantTranscript from './components/AssistantTranscript'
import MicButton from './components/MicButton'
import SettingsModal from './components/SettingsModal'
import TopNav from './components/TopNav'
import { MeshFlow } from './components/background/MeshFlow'
import { useGeolocation } from './hooks/useGeolocation'
import { useVoiceAssistant } from './hooks/useVoiceAssistant'

export default function App() {
  const [destination, setDestination] = useState('')
  const [activeLayer, setActiveLayer] = useState('standard')
  const [selectedRouteId, setSelectedRouteId] = useState('fastest')
  const [highlightPoiCategory, setHighlightPoiCategory] = useState(null)
  // Preferences state for route preferences (used by voice commands via setPreferences)
  const [isNavigating, setIsNavigating] = useState(false)

  const [spokenResponsesEnabled, setSpokenResponsesEnabled] = useState(true)
  const [speechRate, setSpeechRate] = useState(1.0)
  const [unitSystem, setUnitSystem] = useState('km')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [mobilePanel, setMobilePanel] = useState('map') // 'map' | 'history' | 'transcript'

  const searchInputRef = useRef(null)
  const geolocation = useGeolocation()

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault()
        searchInputRef.current?.focus()
      } else if (event.key === 'Escape') {
        setIsSettingsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const applyLocalIntent = useCallback((commandText) => {
    const normalized = commandText.toLowerCase()

    if (normalized.includes('toll')) {
      setSelectedRouteId('toll-free')
      return 'Enabled "Avoid toll roads" and highlighted the toll-free preview corridor.'
    }

    if (normalized.includes('airport')) {
      setDestination('Airport Terminal (Preview)')
      setHighlightPoiCategory('airport')
      setSelectedRouteId('fastest')
      return 'Set destination preview to Airport Terminal and selected the primary corridor.'
    }

    if (normalized.includes('petrol') || normalized.includes('fuel') || normalized.includes('gas')) {
      setHighlightPoiCategory('fuel')
      return 'Highlighted the petrol station preview marker on the map.'
    }

    return null
  }, [])

  const voiceAssistant = useVoiceAssistant({
    spokenResponsesEnabled,
    speechRate,
    onApplyLocalIntent: applyLocalIntent,
  })

  const handleStartNavigation = useCallback(() => {
    setIsNavigating(true)
  }, [])

  const handleStopNavigation = useCallback(() => {
    setIsNavigating(false)
  }, [])

  return (
    <div className="app-shell">
      <MeshFlow />
      <TopNav
        onStartNavigation={handleStartNavigation}
        onStopNavigation={handleStopNavigation}
        isNavigating={isNavigating}
        gpsStatus={geolocation.status}
        onOpenSettings={() => setIsSettingsOpen(true)}
      />

      <main className="workspace-stage">
        <div className="map-panel">
          <div className="map-frame">
            <MapViewport
              activeLayer={activeLayer}
              onChangeLayer={setActiveLayer}
              selectedRouteId={selectedRouteId}
              onSelectRoute={setSelectedRouteId}
              destination={destination}
              highlightPoiCategory={highlightPoiCategory}
              locationStatus={geolocation.status}
              onRequestRecenter={geolocation.requestCurrentLocation}
            />
          </div>
        </div>

        <div
          className={`panel-slot panel-slot--left ${mobilePanel !== 'history' ? 'panel-slot--hidden-mobile' : ''}`}
        >
          <ConversationHistory
            messages={voiceAssistant.messages}
            isListening={voiceAssistant.isListening}
            isSpeaking={voiceAssistant.isSpeaking}
            speakingMessageId={voiceAssistant.speakingMessageId}
            spokenResponsesEnabled={spokenResponsesEnabled}
            onToggleSpokenResponses={() => setSpokenResponsesEnabled((prev) => !prev)}
            onSpeakMessage={voiceAssistant.speakText}
            onStopSpeaking={voiceAssistant.stopSpeaking}
            onClearHistory={voiceAssistant.clearHistory}
          />
        </div>

        <div
          className={`panel-slot panel-slot--right ${mobilePanel !== 'transcript' ? 'panel-slot--hidden-mobile' : ''}`}
        >
          <AssistantTranscript
            messages={voiceAssistant.messages}
            isListening={voiceAssistant.isListening}
            isSpeaking={voiceAssistant.isSpeaking}
            speakingMessageId={voiceAssistant.speakingMessageId}
            interimTranscript={voiceAssistant.interimTranscript}
            voiceStatusNote={voiceAssistant.voiceStatusNote}
            spokenResponsesEnabled={spokenResponsesEnabled}
            onToggleSpokenResponses={() => setSpokenResponsesEnabled((prev) => !prev)}
          />
        </div>

        {/* Mobile Panel Switcher */}
        <nav className="mobile-panel-switcher" aria-label="Workspace panels">
          <button
            type="button"
            className={`mobile-tab-btn ${mobilePanel === 'map' ? 'is-active' : ''}`}
            onClick={() => setMobilePanel('map')}
          >
            <Map size={15} />
            <span>Map</span>
          </button>
          <button
            type="button"
            className={`mobile-tab-btn ${mobilePanel === 'history' ? 'is-active' : ''}`}
            onClick={() => setMobilePanel('history')}
          >
            <Route size={15} />
            <span>Chat</span>
          </button>
          <button
            type="button"
            className={`mobile-tab-btn ${mobilePanel === 'transcript' ? 'is-active' : ''}`}
            onClick={() => setMobilePanel('transcript')}
          >
            <Route size={15} />
            <span>Transcript</span>
          </button>
        </nav>
      </main>

      <div className="mic-zone">
        <MicButton
          isListening={voiceAssistant.isListening}
          isSpeaking={voiceAssistant.isSpeaking}
          isProcessing={false}
          onToggleListening={voiceAssistant.toggleListening}
          onStopSpeaking={voiceAssistant.stopSpeaking}
        />
      </div>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        unitSystem={unitSystem}
        onChangeUnitSystem={setUnitSystem}
        spokenResponsesEnabled={spokenResponsesEnabled}
        onToggleSpokenResponses={() => setSpokenResponsesEnabled((prev) => !prev)}
        speechRate={speechRate}
        onChangeSpeechRate={setSpeechRate}
        activeLayer={activeLayer}
        onChangeLayer={setActiveLayer}
        speechSupported={voiceAssistant.speechSupported}
        ttsSupported={voiceAssistant.ttsSupported}
      />
    </div>
  )
}