import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.tsx';
import Admin from './Admin.tsx';
import Landing from './Landing.tsx';
import './index.css';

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
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/:slug" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
