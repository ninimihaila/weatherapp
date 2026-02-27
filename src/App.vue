<script setup>
import { ref } from 'vue'
import SearchBar from './components/SearchBar.vue'
import WeatherCard from './components/WeatherCard.vue'
import { fetchCityWeather } from './api/weather'

const weatherData = ref(null)
const loading = ref(false)
const error = ref('')

const handleSearch = async (cityName) => {
  loading.value = true
  error.value = ''

  try {
    weatherData.value = await fetchCityWeather(cityName)
  } catch (err) {
    weatherData.value = null
    error.value = err.message || 'Something went wrong while fetching weather data.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="dashboard">
    <section class="container">
      <h1 class="title">Weather Dashboard</h1>
      <p class="subtitle">Search for a city to view current weather conditions.</p>

      <SearchBar :loading="loading" @search="handleSearch" />

      <p v-if="loading" class="status">Loading weather data...</p>
      <p v-else-if="error" class="status status-error">{{ error }}</p>

      <WeatherCard v-if="weatherData && !loading" :weather="weatherData" />
    </section>
  </main>
</template>

<style scoped>
.dashboard {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #f5f7fb;
}

.container {
  width: 100%;
  max-width: 460px;
  text-align: center;
}

.title {
  margin: 0;
  font-size: 28px;
  color: #1f2937;
}

.subtitle {
  margin: 8px 0 20px;
  color: #6b7280;
}

.status {
  margin-top: 16px;
  color: #374151;
}

.status-error {
  color: #b91c1c;
}
</style>
