document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generateBtn');
    const userInput = document.getElementById('userInput');
    const enhancePrompt = document.getElementById('enhancePrompt');
    const promptOutput = document.getElementById('promptOutput');
    const promptText = document.getElementById('promptText');
    const copyBtn = document.getElementById('copyBtn');

    generateBtn.addEventListener('click', () => {
        const idea = userInput.value;
        const enhance = enhancePrompt.checked;

        if (idea.trim() === '') {
            alert('Please enter your idea.');
            return;
        }

        const prompt = generatePrompt(idea, enhance);
        promptText.textContent = prompt;
        promptOutput.style.display = 'block';
    });

    copyBtn.addEventListener('click', () => {
        const textToCopy = promptText.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            alert('Prompt copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    });

    function generatePrompt(idea, enhance) {
        const prompt = `
# Comprehensive Prompt for a Full-Stack Website

## 1. Introduction

This document outlines the requirements for a full-stack web application based on the following idea: "${idea}". The goal is to create a production-ready application with a focus on code quality, scalability, and user experience.

## 2. Project Goals

The primary goal of this project is to develop a fully functional web application that addresses the core user needs defined by the project idea. The application should be intuitive, efficient, and reliable.

## 3. Target Audience

The target audience for this application is [Define Target Audience Here]. Understanding the target audience is crucial for making the right design and feature decisions.

## 4. Core Features

The application will have the following core features:

### 4.1. User Authentication
- User registration with email and password.
- Secure user login and logout.
- Password reset functionality.
- (Optional) Social login with Google/Facebook.

### 4.2. [Feature 1 - Example: E-commerce]
- Product catalog with categories and search functionality.
- Product detail pages with images, descriptions, and prices.
- Shopping cart to add and manage products.
- Secure checkout process with payment gateway integration (e.g., Stripe, PayPal).
- Order history for users.

### 4.3. [Feature 2 - Example: Blogging]
- Create, Read, Update, and Delete (CRUD) operations for blog posts.
- Rich text editor for creating and editing posts.
- Categories and tags for organizing posts.
- Public view for reading posts.
- Commenting system for posts.

### 4.4. Admin Dashboard
- A protected area for administrators to manage the application.
- User management (view, edit, delete users).
- Content management (e.g., manage products, blog posts).
- View application analytics and statistics.

## 5. Technical Stack

The following technical stack is recommended for this project. However, you can propose alternatives if they are better suited for the project requirements.

- **Frontend:** React.js (with Create React App or Next.js for SSR)
- **Backend:** Node.js with Express.js
- **Database:** MongoDB (with Mongoose) or PostgreSQL (with Sequelize)
- **Deployment:** Docker, with a multi-container setup for the frontend, backend, and database.

## 6. Data Models/Schema

The following data models are proposed for the database:

### 6.1. User
- \`username\`: String, required, unique
- \`email\`: String, required, unique
- \`password\`: String, required
- \`createdAt\`: Date, default: Date.now

### 6.2. [Model 1 - Example: Product]
- \`name\`: String, required
- \`description\`: String, required
- \`price\`: Number, required
- \`category\`: String, required
- \`imageUrl\`: String
- \`stock\`: Number, default: 0

### 6.3. [Model 2 - Example: Post]
- \`title\`: String, required
- \`content\`: String, required
- \`author\`: ObjectId (ref: 'User'), required
- \`category\`: String
- \`tags\`: [String]
- \`createdAt\`: Date, default: Date.now

## 7. API Endpoints

The backend should expose the following RESTful API endpoints:

### 7.1. Auth
- \`POST /api/auth/register\`: Register a new user.
- \`POST /api/auth/login\`: Log in a user and return a JWT.
- \`POST /api/auth/logout\`: Log out a user.

### 7.2. [Resource 1 - Example: Products]
- \`GET /api/products\`: Get a list of all products.
- \`GET /api/products/:id\`: Get a single product by ID.
- \`POST /api/products\`: Create a new product (admin only).
- \`PUT /api/products/:id\`: Update a product (admin only).
- \`DELETE /api/products/:id\`: Delete a product (admin only).

### 7.3. [Resource 2 - Example: Posts]
- \`GET /api/posts\`: Get a list of all posts.
- \`GET /api/posts/:id\`: Get a single post by ID.
- \`POST /api/posts\`: Create a new post.
- \`PUT /api/posts/:id\`: Update a post (author or admin only).
- \`DELETE /api/posts/:id\`: Delete a post (author or admin only).

## 8. Pages and Components

The frontend application should be structured into the following pages and components:

### 8.1. Pages
- **Home Page:** The landing page of the application.
- **Login Page:** For users to log in.
- **Register Page:** For users to create a new account.
- **[Page 1 - Example: Products Page]:** Displays a list of products.
- **[Page 2 - Example: Product Detail Page]:** Displays details for a single product.
- **[Page 3 - Example: Blog Page]:** Displays a list of blog posts.
- **[Page 4 - Example: Post Detail Page]:** Displays a single blog post with comments.
- **Admin Dashboard:** The main page for the admin area.

### 8.2. Components
- **Navbar:** The main navigation bar.
- **Footer:** The footer of the application.
- **ProductCard:** A component to display a single product in a list.
- **PostCard:** A component to display a single blog post in a list.
- **CommentSection:** A component for displaying and adding comments.
- **AuthForm:** A reusable form for login and registration.

## 9. Deployment

The application should be containerized using Docker. A \`docker-compose.yml\` file should be provided to orchestrate the services (frontend, backend, database). The deployment process should be well-documented in the README.md file.

## 10. Error Handling and Logging

- **Backend:** Implement a centralized error handling middleware in Express.js. Log errors to the console and/or a file.
- **Frontend:** Handle API errors gracefully and provide feedback to the user.

## 11. Security

- **Authentication:** Use JSON Web Tokens (JWT) for securing API endpoints.
- **Password Hashing:** Hash passwords using a strong hashing algorithm (e.g., bcrypt).
- **Input Validation:** Validate all user input on both the frontend and backend.
- **CORS:** Configure Cross-Origin Resource Sharing (CORS) on the backend.
- **Environment Variables:** Store sensitive information (e.g., API keys, database credentials) in environment variables.

## 12. Scalability

- **Stateless Backend:** The backend should be stateless to allow for horizontal scaling.
- **Database Indexing:** Use indexes on database fields that are frequently queried.
- **Caching:** Implement caching for frequently accessed data.

## 13. Code Quality and Best Practices

- **Code Style:** Follow a consistent code style (e.g., ESLint for JavaScript, Prettier for formatting).
- **Comments:** Write clear and concise comments where necessary.
- **Modularity:** Organize the code into reusable and maintainable modules.
- **Version Control:** Use Git for version control and follow a standard branching model (e.g., GitFlow).

## 14. Testing

- **Unit Tests:** Write unit tests for critical functions and components.
- **Integration Tests:** Write integration tests for API endpoints.
- **End-to-End (E2E) Tests:** (Optional) Write E2E tests using a framework like Cypress or Playwright.
        `;

        if (enhance) {
            return prompt + `
## 15. Enhanced Features

The following enhanced features should be implemented for a more robust and professional application.

### 15.1. CI/CD Pipeline
- Set up a CI/CD pipeline using GitHub Actions or Jenkins.
- The pipeline should automatically run tests, build Docker images, and deploy the application to a staging/production environment.

### 15.2. State Management
- For complex frontend applications, use a state management library like Redux or Zustand.

### 15.3. SEO and Accessibility
- **SEO:** Implement basic SEO best practices, such as using semantic HTML tags, meta tags, and a sitemap.
- **Accessibility:** Ensure the application is accessible to users with disabilities by following WCAG guidelines.

### 15.4. Analytics and Monitoring
- Integrate an analytics tool (e.g., Google Analytics) to track user behavior.
- Set up a monitoring service (e.g., Sentry, Datadog) to track errors and performance issues.

### 15.5. Real-time Features
- (Optional) Implement real-time features using WebSockets (e.g., a real-time chat or notifications).
            `;
        }

        return prompt;
    }
});
