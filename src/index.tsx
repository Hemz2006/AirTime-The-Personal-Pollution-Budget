import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/globals.css'; // Import global styles (includes Tailwind)
import App from './App';
import reportWebVitals from './reportWebVitals'; // Optional: For performance monitoring

// Create root for React 18+
const container = document.getElementById('root') as HTMLElement;
const root = ReactDOM.createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Report web vitals for performance (remove if not needed)
reportWebVitals(console.log);

// Service Worker registration for PWA (optional for offline support)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => {
      console.warn('Service Worker registration failed:', err);
    });
  });
}
