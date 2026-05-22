import Dexie from 'dexie';

export const db = new Dexie('LoopinDB');

db.version(1).stores({
  decks: '++id, name, description, createdAt, order',
  cards: '++id, deckId, front, back, state, due, stability, difficulty, elapsed_days, scheduled_days, reps, lapses, last_review, createdAt, updatedAt',
  studyStats: '++id, date, cardsStudied, newCards, reviewCards, timeSpent'
});
