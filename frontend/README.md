# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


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
