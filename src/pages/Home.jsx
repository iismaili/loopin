import React, { useState, useEffect } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { Link } from 'react-router-dom';
import { Plus, Play, Trash2 } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Home() {
  const { t } = useTranslation();
  const decks = useLiveQuery(() => db.decks.toArray());
  const cards = useLiveQuery(() => db.cards.toArray());

  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const savedSettings = localStorage.getItem('loopin_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const todayString = new Date().toISOString().split('T')[0];
  const todayStats = useLiveQuery(() => db.studyStats.where('date').equals(todayString).first());

  const addDeck = async () => {
    const name = prompt(t('newDeckName') + ':');
    if (name) {
      await db.decks.add({ name, createdAt: new Date() });
    }
  };

  const deleteDeck = async (id) => {
    if (window.confirm(t('deleteDeckPrompt'))) {
      await db.cards.where('deckId').equals(id).delete();
      await db.decks.delete(id);
    }
  };

  const getCardStats = (deckId) => {
    if (!cards) return { total: 0, due: 0, newCards: 0 };
    const deckCards = cards.filter(c => c.deckId === deckId);
    const now = new Date();
    const limitMinutes = settings?.learnAheadLimit !== undefined ? settings.learnAheadLimit : 2;
    const learnAheadLimit = new Date(now.getTime() + limitMinutes * 60000);
    
    let due = deckCards.filter(c => new Date(c.due) <= learnAheadLimit);
    
    if (settings?.useDailyLimits) {
      const stats = todayStats || { newCards: 0, reviewCards: 0 };
      const allowedNew = Math.max(0, (settings.dailyNewLimit || 0) - stats.newCards);
      const allowedReview = Math.max(0, (settings.dailyReviewLimit || 0) - stats.reviewCards);
      
      const newCardsDue = due.filter(c => c.state === 0 || c.state === undefined).slice(0, allowedNew);
      const reviewCardsDue = due.filter(c => c.state !== 0 && c.state !== undefined).slice(0, allowedReview);
      
      due = [...newCardsDue, ...reviewCardsDue];
    }
    
    const newCards = due.filter(c => c.state === 0 || c.state === undefined).length;

    return { total: deckCards.length, due: due.length, newCards };
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>{t('appTitle')}</h2>
        <button className="btn" onClick={addDeck}>
          <Plus size={18} /> {t('addDeck')}
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {decks?.map(deck => {
          const stats = getCardStats(deck.id);
          return (
            <div key={deck.id} className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ margin: '0 0 8px 0' }}>{deck.name}</h3>
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.85rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {t('totalCards')}: {stats.total}
                  </span>
                  <span style={{ color: stats.due > 0 ? 'var(--warning)' : 'var(--success)' }}>
                    {stats.due > 0 ? `${t('dueToday')}: ${stats.due}` : '🎉'}
                  </span>
                  {stats.newCards > 0 && (
                     <span style={{ color: 'var(--info)' }}>
                       {t('newCards')}: {stats.newCards}
                     </span>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <Link to={`/add-card/${deck.id}`} className="btn btn-secondary" title={t('addCard')}>
                  <Plus size={18} />
                </Link>
                <Link to={`/study/${deck.id}`} className="btn">
                  <Play size={18} /> {t('study')}
                </Link>
                <button className="btn btn-secondary btn-icon" onClick={() => deleteDeck(deck.id)} title={t('cancel')} style={{ background: 'transparent', border: 'none', color: 'var(--danger)' }}>
                   <Trash2 size={18} />
                </button>
              </div>
            </div>
          );
        })}
        {decks?.length === 0 && (
          <div className="glass-panel" style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
            {t('loading')}
          </div>
        )}
      </div>
    </div>
  );
}
