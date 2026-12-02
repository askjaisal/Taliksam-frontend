# React + Vite

## Local API

The shared Axios client is in `src/lib/api.js`. During local development it
uses `http://localhost:5000` by default, or the backend origin in `VITE_API_URL`.
Copy `.env.example` to `.env` to override the default.

The Axios client prefixes requests with `/api`; for example:

```js
api.get('/health')
```

For deployment, set `VITE_API_URL` to the deployed backend origin in the Vercel
project settings. Configure the backend's `CLIENT_ORIGIN` to the frontend origin.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
