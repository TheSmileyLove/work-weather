import React, { useEffect, useState } from 'react'
import type { WeatherResponse } from './types'
import CurrentWeather from './CurrentWeather'
import Forecast from './Forecast'
import About from './About'

// API_BASE hardcoded til localhost
const API_BASE = 'http://localhost:8080'

export default function App() {
  const [data, setData] = useState<WeatherResponse | null>(null) // Initialiserer vejrdata
  const [error, setError] = useState<string | null>(null) // Initialiserer fejlmeddelelse
  const [loading, setLoading] = useState(true) // Initialiserer loading-tilstand, så vi kan vise en loading-indikator

  // Henter data from the backend, sætter data, fejl og loading-tilstand
  useEffect(() => {
    fetch(`${API_BASE}/api/weather`)
      .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
      .then(setData)
      .catch(e => setError(String(e)))
      .finally(() => setLoading(false))
  }, [])

  // Hvis data er ved at blive hentet, vis en loading-indikator
  if (loading) return <div style={{ padding: 24 }}>Loading...</div>

  // Hvis der opstår en fejl under hentning af vejre data, vis en fejlmeddelelse
  if (error) return <div style={{ padding: 24, color: 'crimson' }}>Error: {error}</div>

  // Hvis der ikke er data, vis en fejlmeddelelse
  if (!data) return <div style={{ padding: 24, color: 'crimson' }}>Error: Der blev ikke hentet nogen data fra backend.</div>

  // Destructuring til at få fat i de relevante felter fra data-objektet
  // current: Aktuel vejrdata
  // daily: Daglige vejrdata for de næste 7 dage
  // location: Lokationsdata, som indeholder adresse og koordinater
  const { current, daily, location } = data

  return (
    <div style={{ fontFamily: 'Inter, system-ui, sans-serif', minHeight: '80vh'}}>
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: 24, display: 'grid', gap: 16 }}>
        <header>
          <h1 style={{ margin: '8px 0' }}>Velkommen til vejret!</h1>
          <div style={{ color: '#666' }}>{location.address} ({location.latitude.toFixed(4)}, {location.longitude.toFixed(4)})</div>
        </header>
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: '1fr 1fr' }}>
          <CurrentWeather current={current} />
          <Forecast daily={daily} />
        </div>
      </div>
    </div>
  )
}
