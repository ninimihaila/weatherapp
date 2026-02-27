<script setup>
import { ref } from 'vue'

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['search'])
const city = ref('')

const onSubmit = () => {
  const query = city.value.trim()

  if (!query || props.loading) {
    return
  }

  emit('search', query)
}
</script>

<template>
  <form class="search-form" @submit.prevent="onSubmit">
    <input
      v-model="city"
      type="text"
      class="search-input"
      placeholder="Enter city name"
      :disabled="loading"
    />
    <button type="submit" class="search-button" :disabled="loading">
      {{ loading ? 'Searching...' : 'Search' }}
    </button>
  </form>
</template>

<style scoped>
.search-form {
  display: flex;
  gap: 10px;
}

.search-input {
  flex: 1;
  padding: 11px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
}

.search-input:focus {
  outline: 2px solid #93c5fd;
  border-color: #60a5fa;
}

.search-button {
  border: none;
  border-radius: 8px;
  padding: 0 14px;
  background: #2563eb;
  color: white;
  font-size: 14px;
  cursor: pointer;
}

.search-button:disabled,
.search-input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
