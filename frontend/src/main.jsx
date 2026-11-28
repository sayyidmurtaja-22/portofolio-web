import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App.jsx';
import { LanguageProvider } from './LanguageContext.jsx';
import { TransitionProvider } from './motion/TransitionOverlay.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <TransitionProvider>
          <App />
        </TransitionProvider>
      </LanguageProvider>
      <Analytics />
    </BrowserRouter>
  </React.StrictMode>
);
