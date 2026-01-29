<template>
  <div v-if="hasError" class="error-boundary">
    <div class="error-box">
      <h2>⚠️ Something Went Wrong</h2>
      <p class="error-details">{{ error?.message || 'An unexpected error occurred' }}</p>
      <button @click="resetError" class="reset-btn">Try Again</button>
    </div>
  </div>
  <slot v-else />
</template>

<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

const hasError = ref(false)
const error = ref<Error | null>(null)

onErrorCaptured((err: unknown) => {
  hasError.value = true
  error.value = err instanceof Error ? err : new Error(String(err))
  return false
})

const resetError = () => {
  hasError.value = false
  error.value = null
}
</script>

<style scoped>
.error-boundary {
  width: 100%;
  padding: 2rem;
}

.error-box {
  background-color: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 8px;
  padding: 2rem;
  color: #856404;
  text-align: center;
}

.error-box h2 {
  margin-top: 0;
  color: #d39e00;
  font-size: 1.5rem;
}

.error-details {
  font-size: 1rem;
  margin: 1rem 0 1.5rem;
  line-height: 1.6;
  background-color: rgba(255, 255, 255, 0.5);
  padding: 1rem;
  border-radius: 4px;
  font-family: monospace;
}

.reset-btn {
  background-color: #ffc107;
  color: #000;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s ease;
}

.reset-btn:hover {
  background-color: #ffb300;
}
</style>
