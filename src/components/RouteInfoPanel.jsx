import {
  ArrowUpDown,
  Bike,
  Car,
  Clock,
  Footprints,
  MapPin,
  Navigation2,
  Route,
  SlidersHorizontal,
  TrainFront,
  X,
} from 'lucide-react'
import { ROUTE_ALTERNATIVES, TRAVEL_MODES } from '../data/mapConfig'
import './RouteInfoPanel.css'

function TravelModeIcon({ mode }) {
  if (mode === 'transit') return <TrainFront size={14} />
  if (mode === 'walk') return <Footprints size={14} />
  if (mode === 'cycle') return <Bike size={14} />
  return <Car size={14} />
}

export default function RouteInfoPanel({
  origin,
  destination,
  onChangeOrigin,
  onChangeDestination,
  onSwapEndpoints,
  travelMode,
  onChangeTravelMode,
  selectedRouteId,
  onSelectRoute,
  preferences,
  onTogglePreference,
  unitSystem,
}) {
  const distanceLabel = unitSystem === 'mi' ? '-- mi' : '-- km'

  return (
    <aside className="glass-panel route-panel" aria-label="Route information">
      <div className="route-panel__header">
        <div className="route-panel__title-group">
          <span className="route-panel__badge">
            <Route size={15} />
          </span>
          <div>
            <h2 className="route-panel__title">Route Overview</h2>
            <p className="route-panel__subtitle">
              Routing API not connected
            </p>
          </div>
        </div>

        <span className="route-status-pill">Preview</span>
      </div>

      <div className="route-panel__scroll">
        {/* Starting Point & Destination */}
        <section className="route-endpoints" aria-label="Starting point and destination">
          <div className="route-endpoint-row">
            <span className="route-dot route-dot--origin" aria-hidden="true" />
            <div className="route-field-wrap">
              <label htmlFor="route-origin" className="route-field-label">
                Starting point
              </label>
              <input
                id="route-origin"
                type="text"
                className="route-field-input"
                value={origin}
                onChange={(event) => onChangeOrigin(event.target.value)}
                placeholder="Starting location..."
              />
            </div>
          </div>

          <div className="route-connector-line" aria-hidden="true" />

          <div className="route-endpoint-row">
            <MapPin size={14} className="route-pin-icon" aria-hidden="true" />
            <div className="route-field-wrap">
              <label htmlFor="route-destination" className="route-field-label">
                Destination
              </label>
              <input
                id="route-destination"
                type="text"
                className="route-field-input"
                value={destination}
                onChange={(event) => onChangeDestination(event.target.value)}
                placeholder="Enter or say a destination..."
              />
            </div>

            {destination && (
              <button
                type="button"
                className="route-inline-clear"
                onClick={() => onChangeDestination('')}
                aria-label="Clear destination"
              >
                <X size={13} />
              </button>
            )}
          </div>

          <button
            type="button"
            className="route-swap-btn"
            onClick={onSwapEndpoints}
            aria-label="Swap starting point and destination"
            title="Swap origin & destination"
          >
            <ArrowUpDown size={14} />
          </button>
        </section>

        {/* Travel Mode Switcher */}
        <div className="route-modes" role="tablist" aria-label="Travel mode">
          {TRAVEL_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              role="tab"
              aria-selected={travelMode === mode.id}
              className={`route-mode-btn ${
                travelMode === mode.id ? 'is-active' : ''
              }`}
              onClick={() => onChangeTravelMode(mode.id)}
            >
              <TravelModeIcon mode={mode.id} />
              <span>{mode.label}</span>
            </button>
          ))}
        </div>

        {/* Estimated Travel Time & Distance */}
        <section className="route-metrics" aria-label="Journey summary">
          <div className="route-metric-card">
            <div className="route-metric-card__label">
              <Clock size={13} />
              <span>Est. travel time</span>
            </div>
            <div className="route-metric-card__value">-- min</div>
            <div className="route-metric-card__note">Pending routing API</div>
          </div>

          <div className="route-metric-card">
            <div className="route-metric-card__label">
              <Navigation2 size={13} />
              <span>Distance</span>
            </div>
            <div className="route-metric-card__value">{distanceLabel}</div>
            <div className="route-metric-card__note">Pending routing API</div>
          </div>
        </section>

        {/* Route Alternatives */}
        <section className="route-section" aria-label="Route alternatives">
          <div className="route-section__header">
            <h3 className="route-section__title">Route Alternatives</h3>
            <span className="route-section__hint">Select to preview path</span>
          </div>

          <div className="route-alternatives">
            {ROUTE_ALTERNATIVES.map((route) => {
              const isSelected = route.id === selectedRouteId
              const suppressedByTolls =
                preferences.avoidTolls && !route.tollSensitive && route.id === 'fastest'
              return (
                <button
                  key={route.id}
                  type="button"
                  className={`route-alt-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => onSelectRoute(route.id)}
                >
                  <div className="route-alt-card__top">
                    <span className="route-alt-card__name">{route.name}</span>
                    <span className="route-alt-card__tag">{route.tag}</span>
                  </div>
                  <div className="route-alt-card__meta">
                    <span>-- min • {distanceLabel}</span>
                    <span>
                      {suppressedByTolls
                        ? 'Toll preference active'
                        : route.summary}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* Route Preference Controls */}
        <section className="route-section" aria-label="Route preferences">
          <div className="route-section__header">
            <h3 className="route-section__title">
              <SlidersHorizontal size={13} />
              <span>Route Preferences</span>
            </h3>
          </div>

          <div className="route-prefs-list">
            <label className="route-pref-row">
              <span>Avoid toll roads</span>
              <input
                type="checkbox"
                checked={preferences.avoidTolls}
                onChange={() => onTogglePreference('avoidTolls')}
              />
              <span className="route-switch" aria-hidden="true" />
            </label>

            <label className="route-pref-row">
              <span>Avoid highways</span>
              <input
                type="checkbox"
                checked={preferences.avoidHighways}
                onChange={() => onTogglePreference('avoidHighways')}
              />
              <span className="route-switch" aria-hidden="true" />
            </label>

            <label className="route-pref-row">
              <span>Avoid ferries</span>
              <input
                type="checkbox"
                checked={preferences.avoidFerries}
                onChange={() => onTogglePreference('avoidFerries')}
              />
              <span className="route-switch" aria-hidden="true" />
            </label>
          </div>
        </section>
      </div>
    </aside>
  )
}
