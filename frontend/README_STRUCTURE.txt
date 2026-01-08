# Frontend Project Structure (React + Vite + Tailwind)

## Root Files
- **package.json**: Lists dependencies (React, Axios, Tailwind, etc.) and scripts (`dev`, `build`).
- **vite.config.js**: Configuration for the Vite build tool.
- **tailwind.config.js**: Configuration for Tailwind CSS (themes, paths).
- **postcss.config.js**: Configuration for PostCSS (used by Tailwind).
- **stats.html**: (Optional) bundle visualizer if installed.

## Source Code (`src/`)
- **main.jsx**: The entry point. Imports global styles and mounts the App to the DOM.
- **App.jsx**: The main component. handles Routing (react-router-dom) and wraps the app in AuthProvider.
- **index.css**: Global CSS file. Includes Tailwind directives (`@import "tailwindcss";`).

### `context`
- **AuthContext.jsx**: Manages global user state (is logged in?, user details, login/logout functions) so it's accessible anywhere in the app.

### `pages`
- **Login.jsx**: The Login form page.
- **Register.jsx**: The Sign-up form page.
- **Dashboard.jsx**: The main task management view. Handles listing, creating, editing, and deleting tasks.

### `services`
- **api.js**: Creates the Axios instance. Adds an "Interceptor" to automatically attach the JWT token to every request.
- **auth.service.js**: Handles API calls for Login and Register. Manages LocalStorage (saving the token).
- **task.service.js**: Handles API calls for Tasks (CRUD operations).

## Build / Output
- **node_modules/**: External libraries installed by npm (do not edit).
- **dist/**: The "distribution" folder created when you run `npm run build`. Contains the minimized/optimized production code.
