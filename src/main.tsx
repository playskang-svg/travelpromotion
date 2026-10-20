import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './App';
import './index.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  const mount = () => {
    if (rootElement.hasChildNodes()) {
      ReactDOM.hydrateRoot(
        rootElement,
        <React.StrictMode>
          <App />
        </React.StrictMode>,
        {
          onRecoverableError() {
            // Gracefully recover from minor ICU date/space differences between Node and browser
          },
        }
      );
    } else {
      ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
          <App />
        </React.StrictMode>
      );
    }
  };

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(mount);
  } else {
    setTimeout(mount, 0);
  }
}
