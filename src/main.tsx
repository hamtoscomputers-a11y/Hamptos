import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from 'next-themes';
import { preloadRouteChunk } from './lib/routeChunks';
import { capturePrerendered } from './lib/prerendered';
import './index.css';

capturePrerendered();

// Keep the prerendered page on screen until its own chunk is ready to replace it.
preloadRouteChunk(window.location.pathname).then(() => ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Light and dark themes via the `dark` class on <html>. Light is the
        default on a first visit; the visitor's own choice is remembered after that. */}
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <App />
    </ThemeProvider>
  </React.StrictMode>
));
