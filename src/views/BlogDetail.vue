<template>
  <div class="detail-container">
    <div class="nav-controls">
      <button @click="goBack" class="nav-btn back-btn">← Go Back</button>
      <RouterLink to="/" class="nav-btn home-btn">🏠 Home</RouterLink>
    </div>

    <Suspense>
      <template #default>
        <ErrorBoundary>
          <article v-if="post" class="post-detail">
            <header class="post-header">
              <div class="post-category">{{ post.category || 'Article' }}</div>
              <h1>{{ post.title }}</h1>
              <div class="post-meta-detail">
                <span class="author">👤 {{ post.status }}</span>
                <span class="date">📅 {{ formatDateFromString(post.publishedAt) }}</span>
                <span class="read-time">⏱️ {{ getReadTime(post.content) }} min read</span>
              </div>
            </header>

            <div class="post-content">
              <p v-for="(paragraph, index) in getContentParagraphs(post.content)" :key="index" class="paragraph">
                {{ paragraph }}
              </p>
            </div>

            <div class="post-footer">
              <div class="post-tags">
                <span v-if="post.category" class="tag">{{ post.category }}</span>
                <span v-if="post.tags" class="tag">{{ post.tags }}</span>
              </div>
              
              <div class="social-share">
                <p>Share this article:</p>
                <div class="share-buttons">
                  <button class="share-btn twitter">𝕏</button>
                  <button class="share-btn facebook">f</button>
                  <button class="share-btn linkedin">in</button>
                </div>
              </div>
            </div>

            <div class="navigation-footer">
              <button @click="goBack" class="nav-btn back-btn">← Go Back</button>
              <RouterLink to="/" class="nav-btn home-btn">🏠 Home</RouterLink>
            </div>
          </article>

          <template #error="{ error: err }">
            <div class="error-container">
              <h2>Error Loading Post</h2>
              <p>{{ err.message }}</p>
              <button @click="loadPost" class="retry-btn">Retry</button>
              <RouterLink to="/" class="nav-btn">Back to Home</RouterLink>
            </div>
          </template>
        </ErrorBoundary>
      </template>

      <template #fallback>
        <div class="loading">
          <p>Loading blog post...</p>
          <div class="spinner"></div>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import type { BlogPost } from '../services/blogService'
import { blogService } from '../services/blogService'
import ErrorBoundary from '../components/ErrorBoundary.vue'

const router = useRouter()
const route = useRoute()
const post = ref<BlogPost | null>(null)
const error = ref<string | null>(null)

const getContentParagraphs = (text: string): string[] => {
  return text
    .split(/(?<=\.)\s+/)
    .filter(p => p.trim().length > 0)
    .slice(0, 8)
}

const getCurrentDate = (): string => {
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

const loadPost = async () => {
  try {
    error.value = null
    const postId = parseInt(route.params.id as string)

    if (isNaN(postId)) {
      throw new Error('Invalid post ID')
    }

    post.value = await blogService.getPostById(postId)
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'An error occurred'
    throw err
  }
}

const goBack = () => {
  router.back()
}

onMounted(() => {
  loadPost()
})
</script>

<style scoped>
.detail-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

.nav-controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
}

.nav-btn {
  background-color: #34495e;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s ease;
  font-weight: 600;
}

.nav-btn:hover {
  background-color: #2c3e50;
  transform: translateX(-4px);
}

.back-btn {
  background-color: #e74c3c;
}

.back-btn:hover {
  background-color: #c0392b;
}

.home-btn {
  background-color: #27ae60;
}

.home-btn:hover {
  background-color: #229954;
}

.post-detail {
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.post-header {
  border-bottom: 2px solid #ecf0f1;
  padding-bottom: 2rem;
  margin-bottom: 2rem;
}

.post-category {
  display: inline-block;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 1rem;
  text-transform: uppercase;
}

.post-header h1 {
  font-size: 2.5rem;
  color: #2c3e50;
  line-height: 1.3;
  margin: 1rem 0 0.5rem;
  font-weight: 800;
}

.post-meta-detail {
  display: flex;
  gap: 2rem;
  font-size: 0.9rem;
  color: #7f8c8d;
  flex-wrap: wrap;
  margin-top: 1.5rem;
}

.post-meta-detail span {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.post-content {
  line-height: 1.9;
  color: #333;
  margin-bottom: 2rem;
}

.paragraph {
  margin-bottom: 1.8rem;
  font-size: 1.05rem;
  text-align: justify;
  letter-spacing: 0.3px;
}

.paragraph:first-of-type {
  font-size: 1.1rem;
  font-weight: 500;
  color: #2c3e50;
}

.paragraph:last-child {
  margin-bottom: 0;
}

.post-footer {
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 2rem;
  margin: 3rem 0 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.post-tags {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.tag {
  background-color: white;
  border: 1px solid #3498db;
  color: #3498db;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: default;
}

.tag:hover {
  background-color: #3498db;
  color: white;
}

.social-share {
  border-top: 1px solid #ecf0f1;
  padding-top: 1.5rem;
}

.social-share p {
  font-size: 0.95rem;
  color: #555;
  margin-bottom: 1rem;
  font-weight: 600;
}

.share-buttons {
  display: flex;
  gap: 1rem;
}

.share-btn {
  width: 45px;
  height: 45px;
  border: none;
  border-radius: 50%;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
}

.twitter {
  background-color: #1da1f2;
}

.twitter:hover {
  background-color: #1a91da;
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(29, 161, 242, 0.4);
}

.facebook {
  background-color: #1877f2;
}

.facebook:hover {
  background-color: #1560d1;
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(24, 119, 242, 0.4);
}

.linkedin {
  background-color: #0a66c2;
}

.linkedin:hover {
  background-color: #0952a0;
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(10, 102, 194, 0.4);
}

.navigation-footer {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 2px solid #ecf0f1;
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

.error-container {
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 8px;
  padding: 2rem;
  color: #721c24;
  text-align: center;
}

.error-container h2 {
  margin-bottom: 1rem;
}

.error-container p {
  margin-bottom: 1.5rem;
  font-size: 1.05rem;
}

.retry-btn {
  background-color: #721c24;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.3s ease;
  margin-right: 0.5rem;
}

.retry-btn:hover {
  background-color: #5a151a;
}
</style>
