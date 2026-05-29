import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import Admin from './Admin.tsx';
import SuperAdmin from './SuperAdmin.tsx';
import Landing from './Landing.tsx';
import './index.css';

// Register Service Worker for PWA compliance
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => console.log('PWA Service Worker registered with scope: ', reg.scope))
      .catch((err) => console.error('PWA Service Worker registration failed: ', err));
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Landing Portal where anyone can create templates */}
        <Route path="/" element={<Landing />} />
        
        {/* Dynamic Birthday Slideshow presentations */}
        <Route path="/card/:slug" element={<App />} />
        <Route path="/b/:slug" element={<App />} />
        
        {/* Workspace Controls (Powered by Saqib) */}
        <Route path="/creator" element={<Admin />} />
        <Route path="/creator/:slug" element={<Admin />} />

        {/* Super Admin Dashboard */}
        <Route path="/admin" element={<SuperAdmin />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
