<template>
  <div id="app" class="app">
    <RouterView v-slot="{ Component }">
      <Suspense>
        <component :is="Component" />
        <template #fallback>
          <div class="global-loading">
            <div class="spinner"></div>
            <p>Loading...</p>
          </div>
        </template>
      </Suspense>
    </RouterView>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<style scoped>
#app {
  min-height: 100vh;
  background-color: #f5f7fa;
}

.global-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  gap: 1rem;
}

.spinner {
  border: 4px solid #ecf0f1;
  border-top-color: #3498db;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.global-loading p {
  color: #7f8c8d;
  font-size: 1.1rem;
}
</style>
