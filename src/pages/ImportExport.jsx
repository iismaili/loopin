import React, { useState } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { db } from '../db/db';
import { Upload, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';

export default function ImportExport() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const processData = async (data, filename) => {
    if (!data || data.length === 0) return;
    try {
      const deckId = await db.decks.add({ 
        name: filename.split('.')[0] || t('importedDeckName'), 
        createdAt: new Date() 
      });
      
      const cards = data
        .filter(row => row.length >= 2 && row[0] && row[1])
        .map(row => ({
          deckId,
          front: String(row[0]),
          back: String(row[1]),
          state: 0,
          due: new Date(),
          stability: 0,
          difficulty: 0,
          elapsed_days: 0,
          scheduled_days: 0,
          reps: 0,
          lapses: 0,
          createdAt: new Date()
        }));

      if (cards.length > 0) {
        await db.cards.bulkAdd(cards);
        setMessage(`${cards.length} ${t('cardsImported')}`);
      } else {
        setMessage(t('noValidCards'));
      }
    } catch (err) {
      console.error(err);
      setMessage(t('importError'));
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setLoading(true);
    setMessage('');
    
    const ext = file.name.split('.').pop().toLowerCase();
    
    if (ext === 'csv') {
      Papa.parse(file, {
        complete: (results) => {
          processData(results.data, file.name);
        },
        error: () => {
          setMessage(t('csvReadError'));
          setLoading(false);
        }
      });
    } else if (ext === 'xlsx' || ext === 'xls') {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws, { header: 1 });
        processData(data, file.name);
      };
      reader.readAsBinaryString(file);
    } else {
      setMessage(t('unsupportedFile'));
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', gap: '15px' }}>
        <button className="btn btn-secondary btn-icon" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ margin: 0 }}>{t('importCardsTitle')}</h2>
      </div>

      <div className="glass-panel" style={{ padding: '30px' }}>
        <p style={{ color: 'var(--text-muted)' }}>
          {t('importInstructions')}
        </p>
        
        <div style={{ marginTop: '20px', padding: '40px', border: '2px dashed var(--border-color)', borderRadius: '12px', textAlign: 'center' }}>
          <input 
            type="file" 
            id="file-upload" 
            accept=".csv,.xlsx,.xls" 
            style={{ display: 'none' }} 
            onChange={handleFileUpload}
          />
          <label htmlFor="file-upload" className="btn" style={{ cursor: 'pointer' }}>
            <Upload size={18} /> {loading ? t('loading') : t('selectFile')}
          </label>
          
          {message && <div style={{ marginTop: '20px', fontWeight: 'bold', color: 'var(--success)' }}>{message}</div>}
        </div>
      </div>
    </div>
  );
}
