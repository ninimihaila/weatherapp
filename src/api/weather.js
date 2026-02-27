const WEATHER_CODE_LABELS = {
  0: 'Clear Sky',
  1: 'Mainly Clear',
  2: 'Partly Cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing Rime Fog',
  51: 'Light Drizzle',
  53: 'Moderate Drizzle',
  55: 'Dense Drizzle',
  56: 'Light Freezing Drizzle',
  57: 'Dense Freezing Drizzle',
  61: 'Slight Rain',
  63: 'Moderate Rain',
  65: 'Heavy Rain',
  66: 'Light Freezing Rain',
  67: 'Heavy Freezing Rain',
  71: 'Slight Snow Fall',
  73: 'Moderate Snow Fall',
  75: 'Heavy Snow Fall',
  77: 'Snow Grains',
  80: 'Slight Rain Showers',
  81: 'Moderate Rain Showers',
  82: 'Violent Rain Showers',
  85: 'Slight Snow Showers',
  86: 'Heavy Snow Showers',
  95: 'Thunderstorm',
  96: 'Thunderstorm with Slight Hail',
  99: 'Thunderstorm with Heavy Hail',
}

const getWeatherLabel = (code) => WEATHER_CODE_LABELS[code] || 'Unknown'

const fetchCoordinates = async (cityName) => {
  const geocodingUrl = new URL('https://geocoding-api.open-meteo.com/v1/search')
  geocodingUrl.searchParams.set('name', cityName)
  geocodingUrl.searchParams.set('count', '1')

  const response = await fetch(geocodingUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch city coordinates. Please try again.')
  }

  const data = await response.json()
  const result = data.results?.[0]

  if (!result) {
    throw new Error('City not found. Please check the spelling and try again.')
  }

  return {
    city: result.name,
    latitude: result.latitude,
    longitude: result.longitude,
  }
}

const fetchCurrentWeather = async ({ latitude, longitude }) => {
  const weatherUrl = new URL('https://api.open-meteo.com/v1/forecast')
  weatherUrl.searchParams.set('latitude', latitude)
  weatherUrl.searchParams.set('longitude', longitude)
  weatherUrl.searchParams.set(
    'current',
    'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m',
  )
  weatherUrl.searchParams.set('wind_speed_unit', 'kmh')

  const response = await fetch(weatherUrl)

  if (!response.ok) {
    throw new Error('Failed to fetch weather data. Please try again.')
  }

  const data = await response.json()
  const current = data.current

  if (!current) {
    throw new Error('Weather data is unavailable right now.')
  }

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    windSpeed: current.wind_speed_10m,
    condition: getWeatherLabel(current.weather_code),
  }
}

export const fetchCityWeather = async (cityName) => {
  const location = await fetchCoordinates(cityName)
  const weather = await fetchCurrentWeather(location)

  return {
    city: location.city,
    ...weather,
  }
}
