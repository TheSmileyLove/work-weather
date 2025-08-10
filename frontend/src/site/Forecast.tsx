import React from 'react'
import type { WeatherResponse } from './types'
import Card from './Card'
import ForecastDay from './ForecastDay'

type Props = {
  daily: WeatherResponse['daily']
}

export default function Forecast({ daily }: Props) {
  // Er vejrudsigt kassen for de næste 7 dage
  return (
    <Card title="De næste 7‑day vejrudsigt">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8 }}>
        {daily.map(d => ( // Laver en ForecastDay komponent for hver dag
          <ForecastDay key={d.date} day={d} />
        ))}
      </div>
    </Card>
  )
}
