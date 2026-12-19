import { Navigation, Settings, Bluetooth, BluetoothOff, ShieldCheck, ShieldAlert } from 'lucide-react'
import { CloudSunIcon } from './icons/CloudSunIcon'
import './TopNav.css'

const GPS_LABELS = {
  active: 'GPS Connected',
  locating: 'Locating...',
  denied: 'GPS Denied',
  unsupported: 'GPS Unavailable',
  preview: 'GPS Preview',
}

function getGpsLabel(status) {
  return GPS_LABELS[status] || GPS_LABELS.preview
}

export default function TopNav({
  onStartNavigation,
  onStopNavigation,
  isNavigating,
  gpsStatus,
  onOpenSettings,
}) {
  const gpsLabel = getGpsLabel(gpsStatus)

  const getGpsIcon = () => {
    if (gpsStatus === 'active') return <Bluetooth size={14} className="top-nav__gps-icon--active" />
    if (gpsStatus === 'locating') return <Bluetooth size={14} className="top-nav__gps-icon--locating" />
    return <BluetoothOff size={14} className="top-nav__gps-icon--inactive" />
  }

  const getGpsStatusClass = () => {
    if (gpsStatus === 'active') return 'top-nav__gps--active'
    if (gpsStatus === 'locating') return 'top-nav__gps--locating'
    return 'top-nav__gps--inactive'
  }

  return (
    <header className="top-nav" role="banner">
      <div className="top-nav__brand">
        <div className="top-nav__logo" aria-hidden="true">
          <Navigation size={18} strokeWidth={2.2} />
        </div>
        <span className="top-nav__title">TalkMap</span>
      </div>

      <div className="top-nav__center">
        <button
          type="button"
          className={`top-nav__action-btn top-nav__action-btn--start ${isNavigating ? 'is-active' : ''}`}
          onClick={onStartNavigation}
          disabled={isNavigating}
          aria-pressed={isNavigating}
        >
          <ShieldCheck size={14} />
          <span>Start Navigation</span>
        </button>

        <button
          type="button"
          className={`top-nav__action-btn top-nav__action-btn--stop ${!isNavigating ? 'is-active' : ''}`}
          onClick={onStopNavigation}
          disabled={!isNavigating}
          aria-pressed={!isNavigating}
        >
          <ShieldAlert size={14} />
          <span>Stop Navigation</span>
        </button>
      </div>

      <div className="top-nav__right">
        <div className={`top-nav__gps ${getGpsStatusClass()}`} title={gpsLabel}>
          {getGpsIcon()}
          <span className="top-nav__gps-text">{gpsLabel}</span>
        </div>

        <div className="top-nav__weather" title="Weather condition">
          <CloudSunIcon size={14} />
        </div>

        <button
          type="button"
          className="top-nav__icon-btn"
          onClick={onOpenSettings}
          aria-label="Open settings"
          title="Settings"
        >
          <Settings size={17} />
        </button>
      </div>
    </header>
  )
}