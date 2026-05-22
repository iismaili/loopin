import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/db';
import { getNextStates } from '../utils/fsrs';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from '../hooks/useTranslation';

export default function Study() {
  const { t } = useTranslation();
  const { deckId } = useParams();
  const navigate = useNavigate();
  
  const deck = useLiveQuery(() => db.decks.get(Number(deckId)));
  const allCards = useLiveQuery(() => db.cards.where('deckId').equals(Number(deckId)).toArray());
  
  const [currentCard, setCurrentCard] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [dueCards, setDueCards] = useState([]);

  const [settings, setSettings] = useState(null);

  useEffect(() => {
    const savedSettings = localStorage.getItem('loopin_settings');
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings));
    }
  }, []);

  const todayString = new Date().toISOString().split('T')[0];
  const todayStats = useLiveQuery(() => db.studyStats.where('date').equals(todayString).first());

  useEffect(() => {
    if (allCards) {
      const now = new Date();
      const limitMinutes = settings?.learnAheadLimit !== undefined ? settings.learnAheadLimit : 2;
      const learnAheadLimit = new Date(now.getTime() + limitMinutes * 60000);
      
      let due = allCards
        .filter(c => new Date(c.due) <= learnAheadLimit)
        .sort((a, b) => new Date(a.due) - new Date(b.due));

      if (settings?.useDailyLimits) {
        const stats = todayStats || { newCards: 0, reviewCards: 0 };
        const allowedNew = Math.max(0, (settings.dailyNewLimit || 0) - stats.newCards);
        const allowedReview = Math.max(0, (settings.dailyReviewLimit || 0) - stats.reviewCards);
        
        const newCardsDue = due.filter(c => c.state === 0 || c.state === undefined).slice(0, allowedNew);
        const reviewCardsDue = due.filter(c => c.state !== 0 && c.state !== undefined).slice(0, allowedReview);
        
        due = [...newCardsDue, ...reviewCardsDue].sort((a, b) => new Date(a.due) - new Date(b.due));
      }
        
      setDueCards(due);
      
      if (due.length > 0) {
        setCurrentCard(due[0]);
      } else {
        setCurrentCard(null);
      }
    }
  }, [allCards, settings, todayStats]);

  const handleRating = async (rating) => {
    if (!currentCard) return;
    const states = getNextStates(currentCard, settings);
    
    let nextState;
    if (rating === 'again') nextState = states.again;
    else if (rating === 'hard') nextState = states.hard;
    else if (rating === 'good') nextState = states.good;
    else if (rating === 'easy') nextState = states.easy;

    const isNewCard = currentCard.state === undefined || currentCard.state === 0;

    const updatedCard = {
        ...currentCard,
        state: nextState.state,
        due: nextState.due,
        stability: nextState.stability,
        difficulty: nextState.difficulty,
        elapsed_days: nextState.elapsed_days,
        scheduled_days: nextState.scheduled_days,
        reps: nextState.reps,
        lapses: nextState.lapses,
        last_review: nextState.last_review,
        updatedAt: new Date()
    };

    await db.cards.put(updatedCard);
    
    const today = new Date().toISOString().split('T')[0];
    const todayStats = await db.studyStats.where('date').equals(today).first();
    
    if (todayStats) {
      await db.studyStats.update(todayStats.id, {
        cardsStudied: todayStats.cardsStudied + 1,
        newCards: todayStats.newCards + (isNewCard ? 1 : 0),
        reviewCards: todayStats.reviewCards + (isNewCard ? 0 : 1)
      });
    } else {
      await db.studyStats.add({
        date: today,
        cardsStudied: 1,
        newCards: isNewCard ? 1 : 0,
        reviewCards: isNewCard ? 0 : 1,
        timeSpent: 0
      });
    }

    setShowAnswer(false);
  };

  if (!deck) return <div>{t('loading')}</div>;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', gap: '15px' }}>
        <button className="btn btn-secondary btn-icon" onClick={() => navigate('/')}>
          <ArrowLeft size={18} />
        </button>
        <h2 style={{ margin: 0 }}>{deck.name}</h2>
      </div>

      {!currentCard ? (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center' }}>
          <h3>{t('congratulations')}</h3>
          <p style={{ color: 'var(--text-muted)' }}>{t('noMoreCards')}</p>
          <button className="btn" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>{t('backToHome')}</button>
        </div>
      ) : (
        <div className="glass-panel" style={{ padding: '40px', minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ flex: 1, fontSize: '1.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div>
              <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                {currentCard.front}
              </ReactMarkdown>
            </div>
          </div>

          {showAnswer && (
            <>
              <div style={{ borderTop: '1px solid var(--border-color)', margin: '30px 0' }} />
              <div style={{ flex: 1, fontSize: '1.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div>
                  <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>
                    {currentCard.back}
                  </ReactMarkdown>
                </div>
              </div>
            </>
          )}

          <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
            {!showAnswer ? (
              <button className="btn" onClick={() => setShowAnswer(true)} style={{ width: '100%', maxWidth: '300px' }}>
                {t('showAnswer')}
              </button>
            ) : (
              <>
                <button className="btn" style={{ background: 'var(--hard)' }} onClick={() => handleRating('again')}>{t('again')}</button>
                <button className="btn" style={{ background: 'var(--warning)' }} onClick={() => handleRating('hard')}>{t('hard')}</button>
                <button className="btn" style={{ background: 'var(--good)' }} onClick={() => handleRating('good')}>{t('good')}</button>
                <button className="btn" style={{ background: 'var(--easy)' }} onClick={() => handleRating('easy')}>{t('easy')}</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
