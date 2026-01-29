# Blog Application with Vue Router

A modern, fully-featured blog application built with Vue 3, Vue Router, and Vite. This application demonstrates advanced Vue patterns including lazy loading, suspense, error boundaries, and dynamic routing.

## Features

- ✅ **Home Page** - Display a list of blog posts fetched from JSONPlaceholder API
- ✅ **Blog Detail Page** - View full content of individual blog posts
- ✅ **Dynamic Routing** - Navigate between posts using Vue Router
- ✅ **404 Error Handling** - Custom fallback page for non-existent routes
- ✅ **Suspense & Lazy Loading** - Async component loading with loading states
- ✅ **Error Boundaries** - Graceful error handling with recovery options
- ✅ **Navigation** - Go back or return home from any page
- ✅ **Responsive Design** - Mobile-friendly UI
- ✅ **TypeScript Support** - Full type safety

## Project Structure

```
src/
├── components/
│   └── ErrorBoundary.vue       # Error boundary component for error handling
├── views/
│   ├── Home.vue                # Home page with posts list
│   ├── BlogDetail.vue          # Individual post detail page
│   └── NotFound.vue            # 404 error page
├── router/
│   └── index.ts                # Vue Router configuration with lazy loading
├── services/
│   └── blogService.ts          # API service for fetching blog posts
├── App.vue                     # Root component with Suspense
├── main.ts                     # Application entry point
└── style.css                   # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Technology Stack

- **Vue 3** - Progressive JavaScript framework
- **Vue Router 4** - Official router for Vue.js
- **TypeScript** - Static type checking
- **Vite** - Next generation frontend build tool
- **Axios** - Promise-based HTTP client
- **JSONPlaceholder API** - Free fake REST API for testing

## Key Features Explained

### 1. Home Page (`src/views/Home.vue`)
- Fetches blog posts from JSONPlaceholder API
- Displays posts in a responsive grid
- Shows post title and excerpt
- Provides navigation links to detail pages
- Includes error handling with retry functionality
- Uses Suspense for async data loading

### 2. Blog Detail Page (`src/views/BlogDetail.vue`)
- Dynamically loads full post content based on route parameter
- Error boundary for handling fetch errors
- Navigation buttons to go back or return home
- Formatted content display with paragraph separation
- TypeScript validation for route parameters

### 3. 404 Page (`src/views/NotFound.vue`)
- Catches all unmatched routes
- Displays helpful error message
- Provides navigation options
- Shows requested URL for debugging

### 4. Error Boundary (`src/components/ErrorBoundary.vue`)
- Captures component errors
- Displays error message with recovery option
- Prevents error propagation
- Styled for better UX

### 5. Router Configuration (`src/router/index.ts`)
- Lazy-loaded route components with `defineAsyncComponent`
- Dynamic route matching with parameters
- Wildcard route for 404 handling
- Page title updates on route change

### 6. API Service (`src/services/blogService.ts`)
- Centralized API communication
- Type-safe interfaces for API responses
- Error handling and logging
- Axios instance configuration

## Usage Examples

### Navigate to a Blog Post
```vue
<RouterLink :to="{ name: 'BlogDetail', params: { id: post.id } }">
  Read More
</RouterLink>
```

### Use Error Boundary
```vue
<ErrorBoundary>
  <YourComponent />
</ErrorBoundary>
```

### Lazy Load Components
```typescript
const Component = defineAsyncComponent(() => import('./Component.vue'))
```

### Use Suspense
```vue
<Suspense>
  <template #default>
    <YourAsyncComponent />
  </template>
  <template #fallback>
    <LoadingSpinner />
  </template>
</Suspense>
```

## API Integration

The application uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) for demonstration purposes.

### Endpoints Used:
- `GET /posts` - Fetch all blog posts
- `GET /posts/:id` - Fetch a specific blog post

## Error Handling

The application implements multiple layers of error handling:

1. **API Error Handling** - Try-catch blocks in service
2. **Component Error Boundaries** - Catch rendering errors
3. **Route Error Page** - 404 fallback for invalid routes
4. **Suspense Fallback** - Loading states during async operations

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- **Lazy Loading** - Components loaded on demand
- **Code Splitting** - Route-based code splitting via Vite
- **Suspense** - Efficient async component handling
- **Responsive Images** - Mobile-optimized styles

## Future Enhancements

- Add search functionality
- Implement pagination
- Add comments section
- User authentication
- Categories/Tags system
- Bookmark functionality
- Share to social media

## License

MIT License - feel free to use this project for learning and development.

## Contributing

Contributions are welcome! Feel free to fork and submit pull requests.

## Support

For issues or questions, please open an issue on the repository.

---

**Happy blogging! 📝**
