import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function Settings() {
  const navigate = useNavigate();
  const { t, lang } = useTranslation();
  const [settings, setSettings] = useState({
    dailyNewLimit: 20,
    dailyReviewLimit: 200,
    useDailyLimits: false,
    desiredRetention: 90,
    learnAheadLimit: 2,
    useFSRS: true,
    customHardDays: 1,
    customGoodDays: 3,
    customEasyDays: 7,
    theme: 'dark',
    language: 'en'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedSettings = localStorage.getItem('loopin_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const val = type === 'checkbox' ? checked : (type === 'number' || type === 'range' ? Number(value) : value);
    setSettings(prev => ({ ...prev, [name]: val }));
    setSaved(false);
  };

  const saveSettings = () => {
    localStorage.setItem('loopin_settings', JSON.stringify(settings));
    window.dispatchEvent(new Event("storage"));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', gap: '15px' }}>
        <button className="btn btn-secondary btn-icon" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ margin: 0 }}>{t('settingsTitle')}</h2>
      </div>

      <div className="glass-panel" style={{ padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <div className="settings-group">
          <h3>{t('appearance')}</h3>
          <div style={{ display: 'grid', gap: '15px', marginTop: '10px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>{t('themeLabel')}</label>
              <select name="theme" value={settings.theme} onChange={handleChange} className="form-input">
                <option value="dark">{t('darkTheme')}</option>
                <option value="light">{t('lightTheme')}</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '5px' }}>{t('language')}</label>
              <select name="language" value={settings.language || lang} onChange={handleChange} className="form-input">
                <option value="en">English</option>
                <option value="tr">Türkçe</option>
                <option value="es">Español</option>
              </select>
            </div>
          </div>
        </div>

        <div className="settings-group">
          <h3>{t('algorithmSelection')}</h3>
          <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" name="useFSRS" checked={settings.useFSRS} onChange={handleChange} style={{ width: '20px', height: '20px' }} />
            <label style={{ fontWeight: 'bold' }}>{t('useFSRS')}</label>
          </div>
          <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '5px' }}>
            {t('fsrsOffDesc')}
          </small>
        </div>

        {!settings.useFSRS && (
          <div className="settings-group" style={{ borderLeft: '4px solid var(--primary-color)' }}>
            <h3>{t('staticIntervals')}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '15px' }}>
              {t('staticIntervalsDesc')}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--danger)' }}>{t('hardDays')}</label>
                <input type="number" name="customHardDays" value={settings.customHardDays} onChange={handleChange} className="form-input" min="1" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--success)' }}>{t('goodDays')}</label>
                <input type="number" name="customGoodDays" value={settings.customGoodDays} onChange={handleChange} className="form-input" min="1" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--info)' }}>{t('easyDays')}</label>
                <input type="number" name="customEasyDays" value={settings.customEasyDays} onChange={handleChange} className="form-input" min="1" />
              </div>
            </div>
          </div>
        )}

        <div className="settings-group">
          <h3>{t('dailyLimits')}</h3>
          <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <input type="checkbox" name="useDailyLimits" checked={settings.useDailyLimits} onChange={handleChange} style={{ width: '20px', height: '20px' }} />
            <label style={{ fontWeight: 'bold' }}>{t('enableDailyLimits')}</label>
          </div>
          <small style={{ color: 'var(--text-muted)', display: 'block', marginTop: '5px' }}>
            {t('dailyLimitsDesc')}
          </small>
          
          {settings.useDailyLimits && (
            <div style={{ display: 'grid', gap: '15px', marginTop: '15px', padding: '15px', background: 'rgba(0,0,0,0.1)', borderRadius: '8px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>{t('dailyNewLimit')}</label>
                <input type="number" name="dailyNewLimit" value={settings.dailyNewLimit} onChange={handleChange} className="form-input" min="0" />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>{t('dailyReviewLimit')}</label>
                <input type="number" name="dailyReviewLimit" value={settings.dailyReviewLimit} onChange={handleChange} className="form-input" min="0" />
              </div>
            </div>
          )}
        </div>

        {settings.useFSRS && (
          <div className="settings-group">
            <h3>{t('fsrsFineTuning')}</h3>
            <div style={{ display: 'grid', gap: '15px', marginTop: '10px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px' }}>{t('desiredRetention')}</label>
                <input type="range" name="desiredRetention" value={settings.desiredRetention} onChange={handleChange} min="70" max="99" style={{ width: '100%' }} />
                <div style={{ textAlign: 'right', fontSize: '0.9rem', color: 'var(--primary-color)' }}>{settings.desiredRetention}%</div>
              </div>
            </div>
          </div>
        )}

        <div className="settings-group">
          <h3>{t('otherSettings')}</h3>
          <div style={{ marginTop: '10px' }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>{t('learnAheadLimit')}</label>
            <input type="number" name="learnAheadLimit" value={settings.learnAheadLimit} onChange={handleChange} className="form-input" min="0" max="1440" />
            <small style={{ color: 'var(--text-muted)' }}>{t('learnAheadDesc')}</small>
          </div>
        </div>

        <button className="btn" onClick={saveSettings} style={{ marginTop: '10px', alignSelf: 'flex-start' }}>
          <Save size={18} /> {saved ? t('saved') : t('saveSettings')}
        </button>

      </div>
    </div>
  );
}
