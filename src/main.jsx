import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/baloo-2/latin-600.css';
import '@fontsource/baloo-2/latin-800.css';
import '@fontsource/pacifico/latin-400.css';
import '@fontsource-variable/nunito';
import './styles/global.css';
import './styles/sections.css';
import './styles/builder.css';
import './styles/cart.css';
import App from './App.jsx';
import { bootLoader } from './services/bootLoader.js';

bootLoader.progress(45);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

bootLoader.waitForAssets(['img/produtos/copo-acai-logo.webp', 'img/brand/logo-sm.webp']);
