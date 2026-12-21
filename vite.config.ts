import { defineConfig, loadEnv, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import googleReviewsHandler from './api/google-reviews.js';

// Minimal Node globals used by the middleware below (this project does not depend on @types/node).
declare const process: { env: Record<string, string | undefined> };
declare const console: { error: (...args: unknown[]) => void };

/**
 * Serves the Vercel function /api/google-reviews during `npm run dev` and `npm run preview`,
 * so behaviour matches the deployed site (and local testing works with real credentials).
 * On Vercel the file in api/ is deployed as a serverless function directly; this plugin is not used there.
 */
function googleReviewsApi(): Plugin {
  let env: Record<string, string> = {};

  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    const request = req as unknown as { url?: string; method?: string };
    const pathname = (request.url ?? '').split('?')[0];
    if (pathname !== '/api/google-reviews') {
      next();
      return;
    }

    const result = { status: 200, headers: {} as Record<string, string>, body: null as unknown };
    const shim = {
      setHeader(name: string, value: string) {
        result.headers[name.toLowerCase()] = value;
      },
      status(code: number) {
        result.status = code;
        return shim;
      },
      json(body: unknown) {
        result.body = body;
        return shim;
      },
    };

    Promise.resolve(googleReviewsHandler({ method: request.method }, shim))
      .catch((error: unknown) => {
        console.error('[google-reviews] local handler failed', error);
        result.status = 500;
        result.body = { configured: false, error: 'Google reviews are temporarily unavailable.' };
      })
      .finally(() => {
        res.statusCode = result.status;
        for (const [name, value] of Object.entries(result.headers)) res.setHeader(name, value);
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(result.body));
      });
  };

  const applyEnv = (mode: string, root: string) => {
    env = loadEnv(mode, root, '');
    if (!process.env.GOOGLE_MAPS_API_KEY && env.GOOGLE_MAPS_API_KEY) process.env.GOOGLE_MAPS_API_KEY = env.GOOGLE_MAPS_API_KEY;
    if (!process.env.GOOGLE_PLACE_ID && env.GOOGLE_PLACE_ID) process.env.GOOGLE_PLACE_ID = env.GOOGLE_PLACE_ID;
  };

  return {
    name: 'google-reviews-api',
    configResolved(config) {
      applyEnv(config.mode, config.root);
    },
    configureServer(server) {
      applyEnv(server.config.mode, server.config.root);
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      applyEnv(server.config.mode, server.config.root);
      server.middlewares.use(middleware);
    },
  };
}

// Two static HTML entries: the home site (/) and the dedicated Google Reviews page (/reviews/).
// Both paths are resolved from the project root by Vite.

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), googleReviewsApi()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    watch: {
      // Working folders (asset prep, test output) must not trigger page reloads in the preview.
      ignored: ['**/.tmp/**', '**/dist/**'],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        reviews: 'reviews/index.html',
      },
    },
  },
});
