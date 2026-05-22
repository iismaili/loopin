import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from './hooks/useTranslation';
import Home from './pages/Home';
import Study from './pages/Study';
import Settings from './pages/Settings';
import ImportExport from './pages/ImportExport';
import AddCard from './pages/AddCard';
import { Settings as SettingsIcon, Download } from 'lucide-react';

function App() {
  const { t } = useTranslation();
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    const applyTheme = () => {
      const savedSettings = localStorage.getItem('loopin_settings');
      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        if (settings.theme) {
          setTheme(settings.theme);
          document.body.setAttribute('data-theme', settings.theme);
        }
      }
    };

    applyTheme();
    window.addEventListener('storage', applyTheme);
    return () => window.removeEventListener('storage', applyTheme);
  }, []);

  return (
    <BrowserRouter>
      <div className="layout-container">
        <header>
          <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <img src="/logo.png" alt="Loopin Logo" style={{ height: '40px', objectFit: 'contain' }} />
          </Link>
          <div style={{ display: 'flex', gap: '15px' }}>
            <Link to="/import" className="btn btn-secondary btn-icon" title={t('importExport')}>
              <Download size={20} />
            </Link>
            <Link to="/settings" className="btn btn-secondary btn-icon" title={t('settingsTitle')}>
              <SettingsIcon size={20} />
            </Link>
          </div>
        </header>
        
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/study/:deckId" element={<Study />} />
            <Route path="/add-card/:deckId" element={<AddCard />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/import" element={<ImportExport />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
