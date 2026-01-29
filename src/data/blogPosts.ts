import type { BlogPost } from '../services/blogService'

export const blogPosts: BlogPost[] = [
    {
        id: '1',
        title: 'Getting Started with Vue 3',
        content: `Vue 3 is the latest version of the Vue.js framework, bringing significant improvements and new features. It offers better performance, smaller bundle size, and improved TypeScript support. The Composition API is a game-changer for building reusable and maintainable components.

With Vue 3, you can leverage the power of reactive data binding and component-based architecture. The framework handles all the complexity of state management and DOM updates for you. Whether you're building a simple website or a complex single-page application, Vue 3 provides the tools you need.

The setup with Vite makes development incredibly fast with hot module replacement. You can see your changes instantly without losing application state. This dramatically improves the development experience. Vue 3's documentation is comprehensive and the community is vibrant and supportive.

Getting started with Vue 3 is straightforward - you just need Node.js and npm. The CLI tool makes it easy to scaffold a new project with all the necessary configuration. You can start building amazing applications in minutes.`,
        excerpt: 'Learn the fundamentals of Vue 3 and how to build reactive web applications with the latest features.',
        status: 'John Doe',
        category: 'Vue.js',
        tags: 'Vue 3, Frontend, JavaScript',
        viewCount: 1250,
        publishedAt: '2025-12-15',
        createdAt: '2025-12-15',
        updatedAt: '2025-12-15'
    },
    {
        id: '2',
        title: 'Mastering TypeScript for Large Projects',
        content: `TypeScript has become the standard for building large-scale JavaScript applications. It provides static typing, advanced IDE support, and catch errors at compile time rather than runtime. This can save countless hours of debugging in production environments.

Learning TypeScript might seem intimidating at first, but the benefits far outweigh the initial learning curve. You'll write more maintainable and reliable code. Features like interfaces, generics, and decorators enable you to express complex types and relationships.

For large projects, TypeScript's type system acts as living documentation. Other developers can understand the structure and intent of your code without extensive comments. The compiler catches many bugs before they reach production. Refactoring becomes safer and more efficient.

Enterprise teams worldwide trust TypeScript for mission-critical applications. Major frameworks like Angular and Next.js are built with TypeScript. Investing time in learning TypeScript is an investment in becoming a better developer.`,
        excerpt: 'Discover how TypeScript can improve code quality and maintainability in large-scale projects.',
        status: 'Jane Smith',
        category: 'TypeScript',
        tags: 'TypeScript, Best Practices, Enterprise',
        viewCount: 2150,
        publishedAt: '2025-11-28',
        createdAt: '2025-11-28',
        updatedAt: '2025-11-28'
    },
    {
        id: '3',
        title: 'The Future of Web Development with Vite',
        content: `Vite is revolutionizing how we build modern web applications. It uses native ES modules in the browser during development, enabling lightning-fast hot module replacement. No more waiting minutes for your changes to reflect in the browser.

The build process with Vite is also incredibly fast thanks to esbuild. Your production bundles are optimized automatically. Vite supports multiple frameworks out of the box including Vue, React, and Svelte. You can choose your preferred framework without changing your build setup.

Vite's philosophy is to provide the best developer experience possible. The configuration is minimal and sensible by default. You can extend it when needed but most projects work without any configuration. This reduces boilerplate and lets developers focus on building features.

The ecosystem around Vite is growing rapidly. Plugin system allows community members to extend functionality. More and more projects are adopting Vite as their build tool. It's becoming the de facto standard for modern web development.`,
        excerpt: 'Explore why Vite is the future of web development and how it improves developer experience.',
        status: 'Mike Johnson',
        category: 'Build Tools',
        tags: 'Vite, Performance, Build Tools',
        viewCount: 1890,
        publishedAt: '2025-11-10',
        createdAt: '2025-11-10',
        updatedAt: '2025-11-10'
    },
    {
        id: '4',
        title: 'Understanding React Hooks in Modern Development',
        content: `React Hooks have transformed how we write React components. Before Hooks, you had to use class components to access state and lifecycle methods. Hooks allow you to use these features in functional components, making code more reusable and easier to understand.

The most common hooks are useState and useEffect. useState lets you add state to functional components. useEffect lets you perform side effects like fetching data or subscribing to events. Custom hooks let you extract component logic into reusable functions.

One of the best practices with hooks is understanding the dependency array in useEffect. Specifying the wrong dependencies can lead to bugs or performance issues. The React documentation provides excellent guidelines on this. Always think carefully about what should trigger your effects.

Building with hooks encourages better code organization and composition. You can break down complex components into smaller, more focused components. Each component has a single responsibility, making testing and maintenance easier. The community has created thousands of custom hooks you can leverage in your projects.`,
        excerpt: 'Master React Hooks and learn how to write better functional components with side effects.',
        status: 'Sarah Williams',
        category: 'React',
        tags: 'React, Hooks, JavaScript',
        viewCount: 2340,
        publishedAt: '2025-10-22',
        createdAt: '2025-10-22',
        updatedAt: '2025-10-22'
    },
    {
        id: '5',
        title: 'CSS-in-JS: Choosing the Right Solution',
        content: `CSS-in-JS solutions allow you to write CSS within your JavaScript code. This approach has several advantages including scoped styles, dynamic styling, and easier maintenance. Popular libraries include Styled Components, Emotion, and Tailwind CSS.

Styled Components uses template literals to define component styles. The CSS is automatically scoped to the component, preventing naming conflicts. You can use JavaScript to compute styles dynamically. The developer experience is excellent with proper IDE support.

Emotion is a powerful library offering both string and object CSS options. It has a smaller bundle size than Styled Components while maintaining similar features. The flexibility makes it suitable for various use cases. Many successful projects use Emotion in production.

Tailwind CSS takes a different approach with utility-first CSS. Instead of writing custom CSS, you compose styles using predefined utility classes. The initial learning curve is minimal and you can build complex layouts quickly. Tailwind has gained immense popularity in the community. Each approach has trade-offs, choose based on your project requirements.`,
        excerpt: 'Compare different CSS-in-JS solutions and find the best approach for your project.',
        status: 'David Brown',
        category: 'CSS',
        tags: 'CSS-in-JS, Styling, Frontend',
        viewCount: 1654,
        publishedAt: '2025-09-30',
        createdAt: '2025-09-30',
        updatedAt: '2025-09-30'
    },
    {
        id: '6',
        title: 'API Design Best Practices for Modern Applications',
        content: `Designing a good API is crucial for the success of your application. A well-designed API makes integration easy for clients and reduces support burden. RESTful principles provide a solid foundation for API design. Always version your API to allow for evolution without breaking existing clients.

Resource-based design is fundamental to REST APIs. Use nouns for endpoints, not verbs. For example, /api/posts instead of /api/getPosts. HTTP methods like GET, POST, PUT, DELETE indicate the action being performed. This makes APIs intuitive and discoverable.

Error handling is often overlooked but critical for API usability. Provide meaningful error messages and appropriate HTTP status codes. Document error responses clearly. Clients should understand what went wrong and how to fix it. Consistent error formats make client development easier.

Security should be built in from the start. Use HTTPS for all communication. Implement proper authentication and authorization. Rate limiting prevents abuse. Input validation protects against malicious requests. Follow the principle of least privilege. These practices protect both your service and your users.`,
        excerpt: 'Learn how to design robust and user-friendly APIs following REST principles and best practices.',
        status: 'Emma Davis',
        category: 'Backend',
        tags: 'API, REST, Backend Design',
        viewCount: 2125,
        publishedAt: '2025-09-12',
        createdAt: '2025-09-12',
        updatedAt: '2025-09-12'
    }
]
