import React from 'react'
import type { WeatherResponse } from './types'

type Props = {
  day: WeatherResponse['daily'][number]
}

export default function ForecastDay({ day }: Props) {
  // Formater datoen om til dansk format
  const weekday = new Date(day.date).toLocaleDateString('da-DK', { weekday: 'long' })
  const weekdayCapitalized = weekday.charAt(0).toUpperCase() + weekday.slice(1)
  const isWeekend = weekdayCapitalized === 'Lørdag' || weekdayCapitalized === 'Søndag'
  const weekendStyle = isWeekend ? {
      color: '#fff',
      textShadow: '0 1px 2px rgba(0,0,0,0.6)', // Giver en skyggeeffekt for bedre læsbarhed i den vigtig regnbuefarvede baggrund
      background: 'linear-gradient(90deg, red, orange, yellow, green, blue, indigo, violet)', // Regnbuefarver det er jo weekend!
      borderRadius: 6,
      padding: '2px 6px' } : {}

  // Logik for baggrundsfarve baseret på temperatur
  const coldWeatherThreshold = 20 // Definerer tærskel for koldt vejr i grader Celsius
  const isCold = (day.minTempC ?? 0) < coldWeatherThreshold
  const isWarm = (day.maxTempC ?? 0) >= coldWeatherThreshold
  let bgColor: string
  if (isCold && isWarm) { // Hvis minTempC er kold og maxTempC er varm
    bgColor = 'linear-gradient(135deg, #1976d2 0%, #ff9800 60%)'
  } else if (isCold) { // Hvis kun minTempC er kold
    bgColor = '#1976d2' // Kold farve
  } else { // Hvis kun minTempC er varm, så vil maxTempC også være varm
    bgColor = '#ff9800' // Varm farve
  }
  const textColor = isCold && !isWarm ? '#fff' : '#222'
  const tempWord = isCold && isWarm ? 'skiftende' : isCold ? 'koldt' : 'varmt'

  return (
    <div style={{ background: bgColor, borderRadius: 12, padding: 8, textAlign: 'center', border: '1px solid #eef0f6', fontSize: 12, color: textColor }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div>
          <strong style={weekendStyle}>{weekdayCapitalized}</strong>
        </div>
        <div>{day.condition}</div>
        <div style={{ fontWeight: 600 }}>
            {day.minTempC?.toFixed(0)}°/{day.maxTempC?.toFixed(0)}°
        </div>
        <div>
          {day.precipitationMm?.toFixed(1)} mm
        </div>
      </div>
    </div>
  )
}
