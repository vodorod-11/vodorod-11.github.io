import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Production HTML is prerendered at build time (scripts/prerender.mjs), so
// the app hydrates it; the dev server serves an empty root and renders fresh.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
