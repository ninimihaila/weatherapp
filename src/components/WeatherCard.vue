<script setup>
defineProps({
  weather: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="weather-card">
    <h2 class="city">{{ weather.city }}</h2>
    <p class="condition">{{ weather.condition }}</p>
    <p class="temperature">{{ Math.round(weather.temperature) }}°C</p>

    <div class="details">
      <p>Wind: {{ weather.windSpeed }} km/h</p>
      <p>Humidity: {{ weather.humidity }}%</p>
    </div>
  </section>
</template>

<style scoped>
.weather-card {
  margin-top: 20px;
  padding: 20px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.08);
  text-align: left;
}

.city {
  margin: 0;
  font-size: 24px;
  color: #111827;
}

.condition {
  margin: 6px 0 0;
  color: #6b7280;
}

.temperature {
  margin: 14px 0;
  font-size: 38px;
  font-weight: 700;
  color: #1d4ed8;
}

.details {
  color: #374151;
  display: grid;
  gap: 4px;
}

.details p {
  margin: 0;
}
</style>
