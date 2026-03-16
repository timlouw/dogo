# Dogo — Dog Breed Viewer

A React single-page application for browsing dog breeds, viewing random images, and managing favourites. Built as part of the CloudSmiths technical assessment.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later (includes npm)

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   The app reads environment variables from the `environments/` directory. A `.env.local` file is included with sensible defaults:

   | Variable | Description | Default |
   | --- | --- | --- |
   | `VITE_API_BASE_URL` | Dog CEO API base URL | `https://dog.ceo/api` |
   | `VITE_AUTH_API_BASE_URL` | DummyJSON auth API base URL | `https://dummyjson.com` |
   | `VITE_APP_TITLE` | Browser tab title | `Dogo - Development` |

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Log in**

   The app uses the [DummyJSON Auth API](https://dummyjson.com/docs/auth) for authentication. Use the demo credentials displayed on the login page:

   - **Username:** `emilys`
   - **Password:** `emilyspass`

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run tests with Vitest |

## Tech Stack

- **React 19** with functional components and hooks
- **React Router DOM 7** for client-side routing
- **TypeScript 5** in strict mode
- **Vite 8** for build tooling
- **Vitest 4** for unit testing
- **CSS Modules** for scoped styling

## Project Structure

```
src/
├── assets/icons/       # SVG icon components
├── components/         # Reusable UI components
├── context/            # React context providers (app state, auth)
├── models/             # TypeScript interfaces and type aliases
├── pages/              # Route-level page components
└── utils/              # HTTP client, API endpoints, helpers
environments/           # Vite environment variable files
```

## Features

- Browse all dog breeds with search/filter
- View 3 random images per breed
- Favourite/unfavourite images with localStorage persistence - implemented without the optional api/backend task
- Dedicated "My Favourites" page
- Authentication with login, token refresh, and route protection
- Loading indicators and user-friendly error messages
- Responsive layout (desktop sidebar + mobile dropdown)
- 429 rate-limit retry with exponential backoff
- In-memory caching for static API responses
