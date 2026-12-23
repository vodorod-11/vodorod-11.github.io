import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

/**
 * Build-time render of the whole page. scripts/prerender.mjs injects the
 * result into dist/index.html, so crawlers and no-JS visitors get real HTML.
 */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
