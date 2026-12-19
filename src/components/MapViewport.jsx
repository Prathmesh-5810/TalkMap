import { useRef, useState } from 'react'
import { Compass, Layers, LocateFixed, Minus, Plus } from 'lucide-react'
import {
  MAP_LAYERS,
  PREVIEW_POI_MARKERS,
  ROUTE_ALTERNATIVES,
} from '../data/mapConfig'
import { MapPinIcon } from './icons/MapPinIcon'
import { MapPinCheckIcon } from './icons/MapPinCheckIcon'
import { MapPinHouseIcon } from './icons/MapPinHouseIcon'
import { PartyPopperIcon } from './icons/PartyPopperIcon'
import './MapViewport.css'

const MIN_ZOOM = 0.8
const MAX_ZOOM = 2.2

function PoiIcon({ category }) {
  if (category === 'fuel') return <MapPinIcon size={13} />
  if (category === 'airport') return <MapPinHouseIcon size={13} />
  return <MapPinCheckIcon size={13} />
}

export default function MapViewport({
  activeLayer,
  onChangeLayer,
  selectedRouteId,
  onSelectRoute,
  destination,
  highlightPoiCategory,
  locationStatus,
  onRequestRecenter,
}) {
  const [zoom, setZoom] = useState(1.08)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [isLayerMenuOpen, setIsLayerMenuOpen] = useState(false)
  const [selectedPoiId, setSelectedPoiId] = useState(null)

  const dragOriginRef = useRef({ x: 0, y: 0, startPanX: 0, startPanY: 0 })

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + 0.2).toFixed(2))))
  }

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - 0.2).toFixed(2))))
  }

  const handleRecenter = () => {
    setPan({ x: 0, y: 0 })
    setZoom(1.08)
    onRequestRecenter?.()
  }

  const handlePointerDown = (event) => {
    if (event.target.closest('button')) return
    setIsDragging(true)
    dragOriginRef.current = {
      x: event.clientX,
      y: event.clientY,
      startPanX: pan.x,
      startPanY: pan.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!isDragging) return
    const dx = event.clientX - dragOriginRef.current.x
    const dy = event.clientY - dragOriginRef.current.y
    setPan({
      x: Math.max(-240, Math.min(240, dragOriginRef.current.startPanX + dx)),
      y: Math.max(-180, Math.min(180, dragOriginRef.current.startPanY + dy)),
    })
  }

  const handlePointerUp = (event) => {
    if (!isDragging) return
    setIsDragging(false)
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
  }

  const handleWheel = (event) => {
    const delta = event.deltaY < 0 ? 0.12 : -0.12
    setZoom((prev) =>
      Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number((prev + delta).toFixed(2))))
    )
  }

  const activeLayerMeta =
    MAP_LAYERS.find((layer) => layer.id === activeLayer) || MAP_LAYERS[0]

  return (
    <section
      className={`map-viewport map-viewport--${activeLayer} ${isDragging ? 'is-dragging' : ''}`}
      aria-label="Interactive map preview"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
    >
      {/* Preview Mode Badge */}
      <div className="map-placeholder-badge" role="status">
        <span className="map-placeholder-badge__dot" aria-hidden="true" />
        <span>Map Preview Mode • Connect MapLibre GL JS + tile provider for live tiles</span>
      </div>

      {/* Interactive Cartographic Vector Surface */}
      <div
        className="map-canvas-transform"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
        }}
      >
        <svg
          className="map-vector"
          viewBox="0 0 800 560"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Vector map preview showing street grid and route geometry"
        >
          <defs>
            <pattern
              id="map-grid-pattern"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(148, 163, 184, 0.05)"
                strokeWidth="1"
              />
            </pattern>

            <linearGradient id="water-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0a1628" />
              <stop offset="100%" stopColor="#0d1b33" />
            </linearGradient>
          </defs>

          {/* Subtle coordinate grid */}
          <rect width="800" height="560" fill="url(#map-grid-pattern)" />

          {/* Urban green zones / parks */}
          <path
            d="M 95 95 Q 155 75, 205 110 L 220 185 Q 145 205, 85 165 Z"
            className="map-land-park"
          />
          <path
            d="M 595 360 Q 675 340, 725 395 L 700 475 Q 615 480, 580 420 Z"
            className="map-land-park"
          />

          {/* River / waterway */}
          <path
            d="M -20 465 C 125 435, 195 505, 345 470 S 590 365, 825 435 L 825 580 L -20 580 Z"
            fill="url(#water-grad)"
            opacity="0.92"
          />

          {/* Topographic contours shown in terrain mode */}
          {activeLayer === 'terrain' && (
            <g className="map-contours">
              <ellipse cx="185" cy="145" rx="115" ry="70" />
              <ellipse cx="185" cy="145" rx="75" ry="44" />
              <ellipse cx="645" cy="140" rx="130" ry="82" />
              <ellipse cx="645" cy="140" rx="85" ry="50" />
              <ellipse cx="465" cy="395" rx="125" ry="62" />
            </g>
          )}

          {/* Secondary street network */}
          <g className="map-roads-minor">
            <path d="M 60 120 L 740 120" />
            <path d="M 60 210 L 740 210" />
            <path d="M 60 300 L 740 300" />
            <path d="M 60 390 L 740 390" />
            <path d="M 150 40 L 150 510" />
            <path d="M 270 40 L 270 510" />
            <path d="M 390 40 L 390 510" />
            <path d="M 510 40 L 510 510" />
            <path d="M 630 40 L 630 510" />
            <path d="M 120 430 L 360 150" />
            <path d="M 410 430 L 675 110" />
          </g>

          {/* Primary arterial corridors */}
          <g className="map-roads-major">
            <path d="M -10 355 C 165 340, 290 285, 425 255 S 645 205, 815 165" />
            <path d="M 205 535 C 225 405, 255 310, 315 220 S 430 90, 480 -10" />
            <path d="M 185 85 C 325 145, 470 215, 675 335" />
            <circle cx="390" cy="260" r="18" className="map-roundabout" />
          </g>

          {/* Traffic preview corridor strokes */}
          {activeLayer === 'traffic' && (
            <g className="map-traffic-overlay">
              <path
                d="M 180 335 C 250 315, 315 280, 390 260"
                className="traffic-flow traffic-flow--moderate"
              />
              <path
                d="M 390 260 C 485 235, 575 215, 685 190"
                className="traffic-flow traffic-flow--clear"
              />
              <path
                d="M 235 425 C 260 355, 290 295, 330 235"
                className="traffic-flow traffic-flow--busy"
              />
            </g>
          )}

          {/* Route alternatives visualization (preview geometry) */}
          <g className="map-routes">
            {ROUTE_ALTERNATIVES.map((route) => {
              const isSelected = route.id === selectedRouteId
              if (isSelected) return null
              return (
                <path
                  key={route.id}
                  d={route.svgPath}
                  className="map-route-alt"
                  onClick={() => onSelectRoute(route.id)}
                />
              )
            })}

            {ROUTE_ALTERNATIVES.filter((r) => r.id === selectedRouteId).map((route) => (
              <g key={route.id}>
                <path d={route.svgPath} className="map-route-glow" />
                <path d={route.svgPath} className="map-route-active" />
                <path d={route.svgPath} className="map-route-flow" />
              </g>
            ))}
          </g>

          {/* District labels (generic cartographic preview labels) */}
          <g className="map-labels">
            <text x="148" y="142">WESTSIDE PARK</text>
            <text x="392" y="182">MIDTOWN GRID</text>
            <text x="580" y="142">AIRPORT SECTOR</text>
            <text x="245" y="492">SOUTH HARBOR</text>
          </g>
        </svg>

        {/* Origin Marker */}
        <div
          className="map-marker map-marker--origin"
          style={{ left: '28.75%', top: '69.64%' }}
          title={
            locationStatus === 'active'
              ? 'Current Browser Location'
              : 'Origin (Preview)'
          }
        >
          <span className="map-marker__pulse" />
          <span className="map-marker__core" />
          <span className="map-marker__tag">Start</span>
        </div>

        {locationStatus === 'active' && (
          <div
            className="location-reached"
            style={{ left: '28.75%', top: '62%' }}
          >
            <PartyPopperIcon size={32} />
          </div>
        )}

        {/* Preview POI Markers */}
        {PREVIEW_POI_MARKERS.map((poi) => {
          const isHighlighted =
            highlightPoiCategory && poi.category === highlightPoiCategory
          const isSelected = selectedPoiId === poi.id
          return (
            <button
              key={poi.id}
              type="button"
              className={`map-marker map-marker--poi ${isHighlighted ? 'is-highlighted' : ''} ${isSelected ? 'is-selected' : ''}`}
              style={{
                left: `${(poi.x / 800) * 100}%`,
                top: `${(poi.y / 560) * 100}%`,
              }}
              onClick={() => setSelectedPoiId((prev) => (prev === poi.id ? null : poi.id))}
              aria-label={poi.label}
            >
              <PoiIcon category={poi.category} />
              {(isSelected || isHighlighted) && (
                <span className="map-marker__tooltip">{poi.label}</span>
              )}
            </button>
          )
        })}

        {/* Destination Marker */}
        <div
          className={`map-marker map-marker--destination ${destination ? 'is-named' : ''}`}
          style={{ left: '71.875%', top: '33.03%' }}
        >
          <div className="map-marker__pin">
            <MapPinCheckIcon size={18} strokeWidth={2.3} />
          </div>
          <span className="map-marker__dest-label">
            {destination || 'Destination (Preview)'}
          </span>
        </div>
      </div>

      {/* Floating Map Controls */}
      <div className="map-controls">
        <div className="map-controls__group">
          <button
            type="button"
            className="map-control-btn"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus size={17} />
          </button>
          <button
            type="button"
            className="map-control-btn"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <Minus size={17} />
          </button>
        </div>

        <button
          type="button"
          className="map-control-btn map-control-btn--single"
          onClick={handleRecenter}
          aria-label="Recenter map"
          title="Recenter map"
        >
          <LocateFixed size={17} />
        </button>

        <div className="map-layer-anchor">
          <button
            type="button"
            className={`map-control-btn map-control-btn--single ${isLayerMenuOpen ? 'is-active' : ''}`}
            onClick={() => setIsLayerMenuOpen((prev) => !prev)}
            aria-label="Map layers"
            aria-expanded={isLayerMenuOpen}
            title={`Map layer: ${activeLayerMeta.label}`}
          >
            <Layers size={17} />
          </button>

          {isLayerMenuOpen && (
            <div className="map-layer-popover" role="dialog" aria-label="Map layers">
              <div className="map-layer-popover__title">Map Layer</div>
              {MAP_LAYERS.map((layer) => (
                <button
                  key={layer.id}
                  type="button"
                  className={`map-layer-option ${layer.id === activeLayer ? 'is-selected' : ''}`}
                  onClick={() => {
                    onChangeLayer(layer.id)
                    setIsLayerMenuOpen(false)
                  }}
                >
                  <span className="map-layer-option__name">{layer.label}</span>
                  <span className="map-layer-option__desc">{layer.description}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom telemetry bar */}
      <div className="map-telemetry-bar">
        <div className="map-telemetry-pill">
          <Compass size={13} />
          <span>N</span>
        </div>
        <div className="map-telemetry-pill map-telemetry-pill--mono">
          <span>Zoom {Math.round(zoom * 100)}%</span>
          <span className="map-telemetry-sep">•</span>
          <span>{activeLayerMeta.label}</span>
        </div>
      </div>
    </section>
  )
}