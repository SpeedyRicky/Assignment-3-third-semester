import { blogPosts } from '../data/blogPosts'

export interface BlogPost {
  id: string
  title: string
  content: string
  excerpt?: string
  featuredImage?: string
  status: string
  category?: string
  tags?: string
  viewCount: number
  publishedAt: string
  createdAt: string
  updatedAt: string
}

export const blogService = {
  async getPosts(): Promise<BlogPost[]> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))
      return blogPosts
    } catch (error) {
      console.error('Error fetching posts:', error)
      throw new Error('Failed to fetch blog posts')
    }
  },

  async getPostById(id: string): Promise<BlogPost> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300))
      const post = blogPosts.find(p => p.id === id)
      if (!post) {
        throw new Error('Post not found')
      }
      return post
    } catch (error) {
      console.error(`Error fetching post with id ${id}:`, error)
      throw new Error('Failed to fetch blog post')
    }
  }
}

