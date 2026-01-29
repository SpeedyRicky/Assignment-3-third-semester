<template>
  <div class="not-found-container">
    <div class="error-content">
      <h1 class="error-code">404</h1>
      <h2 class="error-title">Page Not Found</h2>
      <p class="error-message">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>

      <div class="suggestions">
        <p>Here are some helpful links:</p>
        <nav class="links">
          <RouterLink to="/" class="link-btn home">🏠 Back to Home</RouterLink>
          <button @click="goBack" class="link-btn back">← Go Back</button>
        </nav>
      </div>

      <div class="debug-info">
        <p><strong>Requested Route:</strong> {{ route.fullPath }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter, useRoute, RouterLink } from 'vue-router'

const router = useRouter()
const route = useRoute()

const goBack = () => {
  router.back()
}
</script>

<style scoped>
.not-found-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 2rem;
}

.error-content {
  background: white;
  border-radius: 16px;
  padding: 3rem;
  max-width: 600px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.error-code {
  font-size: 5rem;
  font-weight: bold;
  color: #667eea;
  margin: 0;
  line-height: 1;
}

.error-title {
  font-size: 1.8rem;
  color: #2c3e50;
  margin: 1rem 0 0.5rem;
}

.error-message {
  font-size: 1.1rem;
  color: #7f8c8d;
  margin: 1rem 0 2rem;
  line-height: 1.6;
}

.suggestions {
  margin: 2rem 0;
}

.suggestions p {
  color: #555;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.links {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.link-btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 600;
}

.home {
  background-color: #667eea;
  color: white;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.home:hover {
  background-color: #5568d3;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.back {
  background-color: #95a5a6;
  color: white;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.back:hover {
  background-color: #7f8c8d;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.debug-info {
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #ecf0f1;
  text-align: left;
}

.debug-info p {
  color: #95a5a6;
  font-size: 0.9rem;
  margin: 0;
  word-break: break-all;
}

.debug-info strong {
  color: #7f8c8d;
}

@media (max-width: 600px) {
  .error-content {
    padding: 2rem;
  }

  .error-code {
    font-size: 3.5rem;
  }

  .error-title {
    font-size: 1.5rem;
  }

  .links {
    flex-direction: column;
  }

  .link-btn {
    width: 100%;
  }
}
</style>
