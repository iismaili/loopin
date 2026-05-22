import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { ArrowLeft, Save } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function AddCard() {
  const { t } = useTranslation();
  const { deckId } = useParams();
  const navigate = useNavigate();
  const deck = useLiveQuery(() => db.decks.get(Number(deckId)));

  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [message, setMessage] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    if (!front.trim() || !back.trim()) {
      setMessage(t('fillBothFields'));
      return;
    }

    try {
      await db.cards.add({
        deckId: Number(deckId),
        front,
        back,
        state: 0,
        due: new Date(),
        stability: 0,
        difficulty: 0,
        elapsed_days: 0,
        scheduled_days: 0,
        reps: 0,
        lapses: 0,
        createdAt: new Date()
      });
      setFront('');
      setBack('');
      setMessage(t('cardAddedSuccess'));
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage(t('cardAddError'));
    }
  };

  if (!deck) return <div>{t('loading')}</div>;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '30px', gap: '15px' }}>
        <button className="btn btn-secondary btn-icon" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
        </button>
        <h2 style={{ margin: 0 }}>{t('addCardTitle')}: {deck.name}</h2>
      </div>

      <div className="glass-panel" style={{ padding: '30px' }}>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>{t('frontQuestion')}</label>
            <textarea 
              value={front}
              onChange={(e) => setFront(e.target.value)}
              style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
              placeholder={t('frontPlaceholder')}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>{t('backAnswer')}</label>
            <textarea 
              value={back}
              onChange={(e) => setBack(e.target.value)}
              style={{ width: '100%', minHeight: '100px', resize: 'vertical' }}
              placeholder={t('backPlaceholder')}
            />
          </div>

          {message && (
            <div style={{ color: message.includes('error') ? 'var(--danger)' : 'var(--success)' }}>
              {message}
            </div>
          )}

          <button type="submit" className="btn" style={{ alignSelf: 'flex-start' }}>
            <Save size={18} /> {t('saveAndAddNew')}
          </button>
        </form>
      </div>
    </div>
  );
}
