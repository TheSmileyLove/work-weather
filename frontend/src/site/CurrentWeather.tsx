import React from 'react'
import type { WeatherResponse } from './types'
import Card from './Card'

type Props = {
  current: WeatherResponse['current']
}

export default function CurrentWeather({ current }: Props) {
  const isCold = current.temperatureC < 20 // Tjek om det er koldt eller varmt
  const tempWord = isCold ? 'koldt' : 'varmt' // Tekst til at beskrive temperaturen
  const tempColor = isCold ? '#1976d2' : '#ff9800' // Blå eller orange farve afhængig af temperaturen
  const isWindy = current.windSpeedMs >= 8 // 8 m/s siger vi er anset som frist vind
  const isVeryWindy = current.windSpeedMs >= 32 // Orkanstyrke er 32,6 m/s eller mere
  const isRain = /regn/i.test(current.condition) // Tjekker om vejret indeholder ordet "regn"

  let advice: string[] = [] // Rådgivning baseret på vejret som umuligt kan tage fejl
  if (isVeryWindy) { // Hvis det er meget kræftig vind, er dette det eneste råd vi giver
    advice.push('Det er ikke den bedste dag at bevæge sig udenfor, så er det heldigt du kan arbejde hjemme.')
  } else {
    // Hvis det ikke er meget kræftig vind, kan vi give flere råd
    if (isCold) advice.push('Husk at tage ekstra tøj på til arbejde, det er koldt.')
    if (isWindy) advice.push('Tag noget vindtæt tøj på, da det blæser i dag.')
    if (isRain) advice.push('Husk regntøj eller en paraply, ellers bliver du våd.')
  }

  return (
    <Card title="Vejret i dag">
      <div style={{ marginBottom: 12  }} >
        Det bliver {<strong style={{ color: tempColor }}>{tempWord}</strong>} i dag med en temperatur på {current.temperatureC.toFixed(1)} °C.
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: 8 }}>
        <div><strong>Vejforhold:</strong> {current.condition}</div>
        <div><strong>Fugtighed:</strong> {current.humidityPct.toFixed(0)}%</div>
        <div><strong>Vindstyrke:</strong> {current.windSpeedMs.toFixed(1)} m/s</div>
      </div>
      <div style={{ marginTop: 12, color: '#444' }}>
        <strong>Råd til turen på arbejde:</strong> {advice.length > 0 ? advice.join(' ') : 'Ingen særlige forhold i dag, nyd det!.'}
      </div>
    </Card>
  )
}

