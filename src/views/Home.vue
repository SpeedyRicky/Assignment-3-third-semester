<template>
  <div class="home-container">
    <header class="header">
      <div class="header-content">
        <h1>📝 Tech Blog</h1>
        <p class="subtitle">See articles on technology and programming</p>
      </div>
    </header>

    <Suspense>
      <template #default>
        <div class="posts-grid">
          <article
            v-for="post in posts"
            :key="post.id"
            class="post-card"
          >
            <div class="post-category">{{ post.category || 'Article' }}</div>
            <h2 class="post-title">{{ post.title }}</h2>
            <div class="post-meta">
              <span class="author">👤 {{ post.status }}</span>
              <span class="date">📅 {{ formatDateFromString(post.publishedAt) }}</span>
              <span class="read-time">⏱️ {{ getReadTime(post.content) }} min read</span>
            </div>
            <p class="post-excerpt">{{ truncateText(post.excerpt || post.content, 160) }}</p>
            <RouterLink
              :to="{ name: 'BlogDetail', params: { id: post.id } }"
              class="read-more"
            >
              Continue Reading →
            </RouterLink>
          </article>
        </div>
      </template>

      <template #fallback>
        <div class="loading">
          <p>Loading blog posts...</p>
          <div class="spinner"></div>
        </div>
      </template>
    </Suspense>

    <div v-if="error" class="error-message">
      <p>⚠️ {{ error }}</p>
      <button @click="retry" class="retry-btn">Try Again</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import type { BlogPost } from '../services/blogService'
import { blogService } from '../services/blogService'

const posts = ref<BlogPost[]>([])
const error = ref<string | null>(null)

const truncateText = (text: string, length: number): string => {
  const shortened = text.length > length ? text.substring(0, length) + '...' : text
  return shortened.replace(/\n+/g, ' ')
}

const formatDate = (): string => {
  const date = new Date()
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const formatDateFromString = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

const getReadTime = (text: string): number => {
  const wordsPerMinute = 200
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

const loadPosts = async () => {
  try {
    error.value = null
    posts.value = await blogService.getPosts()
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred'
  }
}

const retry = () => {
  loadPosts()
}

onMounted(() => {
  loadPosts()
})
</script>

<style scoped>
.home-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 12px;
  margin-bottom: 3rem;
  text-align: center;
}

.header-content {
  max-width: 800px;
  margin: 0 auto;
}

.header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
  font-weight: 800;
  letter-spacing: -1px;
}

.subtitle {
  font-size: 1.3rem;
  opacity: 0.95;
  font-weight: 300;
  letter-spacing: 0.5px;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.post-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  border-left: 4px solid #3498db;
  position: relative;
  overflow: hidden;
}

.post-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, rgba(52, 152, 219, 0.1) 0%, transparent 100%);
  border-radius: 0 12px 0 0;
}

.post-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.post-category {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.4rem 0.8rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 1rem;
  width: fit-content;
  text-transform: uppercase;
  position: relative;
  z-index: 1;
}

.post-title {
  font-size: 1.5rem;
  color: #2c3e50;
  margin-bottom: 0.8rem;
  line-height: 1.5;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.post-meta {
  display: flex;
  gap: 1.5rem;
  font-size: 0.85rem;
  color: #7f8c8d;
  margin-bottom: 1.2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #ecf0f1;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;
}

.post-meta span {
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.post-excerpt {
  color: #555;
  font-size: 0.97rem;
  line-height: 1.7;
  margin-bottom: 1.5rem;
  flex-grow: 1;
  position: relative;
  z-index: 1;
}

.read-more {
  color: #3498db;
  text-decoration: none;
  font-weight: 700;
  transition: all 0.3s ease;
  align-self: flex-start;
  position: relative;
  padding-bottom: 4px;
  z-index: 1;
}

.read-more::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #3498db;
  transition: width 0.3s ease;
}

.read-more:hover {
  color: #2980b9;
}

.read-more:hover::after {
  width: 100%;
}

.loading {
  text-align: center;
  padding: 3rem;
}

.loading p {
  font-size: 1.2rem;
  color: #7f8c8d;
  margin-bottom: 1.5rem;
}

.spinner {
  border: 4px solid #ecf0f1;
  border-top-color: #3498db;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error-message {
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 1.5rem;
  color: #721c24;
  text-align: center;
  max-width: 600px;
  margin: 2rem auto;
}

.error-message p {
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.retry-btn {
  background-color: #721c24;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: all 0.3s ease;
  font-weight: 600;
}

.retry-btn:hover {
  background-color: #5a151a;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(114, 28, 36, 0.3);
}
</style>
