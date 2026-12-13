import { useCallback, useState } from 'react'

/**
 * Manages user-initiated browser geolocation without fabricating coordinates.
 */
export function useGeolocation() {
  const [status, setStatus] = useState('preview') // 'preview' | 'locating' | 'active' | 'denied' | 'unsupported'
  const [coords, setCoords] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const requestCurrentLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('unsupported')
      setErrorMessage('Browser geolocation is unavailable in this environment.')
      return
    }

    setStatus('locating')
    setErrorMessage('')

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          lat: Number(position.coords.latitude.toFixed(4)),
          lng: Number(position.coords.longitude.toFixed(4)),
        })
        setStatus('active')
      },
      (err) => {
        setStatus('denied')
        setErrorMessage(err.message || 'Location access was declined.')
      },
      {
        enableHighAccuracy: false,
        timeout: 8000,
        maximumAge: 60000,
      }
    )
  }, [])

  const resetToPreview = useCallback(() => {
    setCoords(null)
    setStatus('preview')
    setErrorMessage('')
  }, [])

  return {
    status,
    coords,
    errorMessage,
    requestCurrentLocation,
    resetToPreview,
  }
}
