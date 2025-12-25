# AI Coding Guidelines for auth-ui

## Architecture Overview
This is a React single-page application (SPA) built with Vite, featuring authentication and an e-commerce dashboard. The app uses conditional rendering based on login state: unauthenticated users see login/signup forms, while authenticated users access a sidebar-navigated dashboard with products and users sections.

Key files:
- `src/App.jsx`: Main app component with routing logic and auth state management
- `src/components/AuthLayout.jsx`: Reusable wrapper for auth pages
- `src/components/Pages/`: Login and Signup components (note: capital 'P' in folder name)
- Data is hardcoded in `App.jsx` (e.g., `productsData` array)

## Component Patterns
- Use functional components with React hooks
- Auth components extend `AuthLayout` for consistent styling
- Dashboard components use inline styles for dark theme consistency
- Example: `<AuthLayout title="Welcome back" subtitle="Sign in to continue">`

## Styling Conventions
- Auth pages: CSS classes in `src/components/styles/auth.css`
- Dashboard: Inline styles in JSX for rapid prototyping
- Theme: Dark background (#020617, #0b1220) with white text and accent colors
- Font: Inter sans-serif

## Routing & State
- `react-router-dom` for navigation
- Auth state managed with `useState` in `App.jsx`
- Protected routes via conditional rendering (no route guards)
- Default redirects: `/products` when logged in, `/login` when not

## Data Handling
- Currently hardcoded arrays (e.g., products with id, name, price, rating, brand, category, image)
- No API integration yet - prepare for future backend endpoints
- Filtering logic: Use array methods like `filter()` for client-side operations

## Development Workflow
- `npm run dev`: Start development server
- `npm run build`: Production build
- `npm run lint`: ESLint check (custom rule: ignore unused vars starting with uppercase)
- No tests configured yet

## Import Paths
- Relative imports: `"./components/Pages/Login"` (match exact case: 'Pages' not 'pages')
- From subfolders: `"../AuthLayout"` from `Pages/` to `components/`

## Code Quality
- ESLint enabled with React hooks and refresh plugins
- Follow JSX best practices: self-closing tags, proper key props in lists
- Component naming: PascalCase for files and exports</content>
<parameter name="filePath">c:\Users\hp\OneDrive\Desktop\december\auth-ui\.github\copilot-instructions.md