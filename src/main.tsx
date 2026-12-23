import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from 'next-themes';
import { Provider } from 'react-redux';
import { store } from './store';
import { fetchWishlist } from './store/wishlistSlice';
import { preloadRouteChunk } from './lib/routeChunks';
import './index.css';

// Adopt the server's saved products once at start-up. localStorage has already
// seeded the store by this point, so the heart renders immediately and this
// only corrects it — a failed request leaves the local copy alone.
store.dispatch(fetchWishlist());

// Keep the prerendered page on screen until its own chunk is ready to replace it.
preloadRouteChunk(window.location.pathname).then(() => ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Light and dark themes via the `dark` class on <html>. Light is the
        default on a first visit; the visitor's own choice is remembered after that. */}
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <Provider store={store}>
        <App />
      </Provider>
    </ThemeProvider>
  </React.StrictMode>
));
