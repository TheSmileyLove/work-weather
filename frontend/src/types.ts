# TypeScript type for vejrdata respons fra backend
export type WeatherResponse = {
  location: { latitude: number; longitude: number; address: string }
  current: { temperatureC: number; humidityPct: number; windSpeedMs: number; condition: string }
  daily: { date: string; minTempC: number | null; maxTempC: number | null; precipitationMm: number | null; condition: string }[]
}
