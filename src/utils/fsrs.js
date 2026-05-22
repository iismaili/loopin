import { fsrs, createEmptyCard, Rating } from 'ts-fsrs';

const f = fsrs();

export const RATING_AGAIN = Rating.Again;
export const RATING_HARD = Rating.Hard;
export const RATING_GOOD = Rating.Good;
export const RATING_EASY = Rating.Easy;

export const getNextStates = (dbCard, settings = null) => {
  const card = createEmptyCard();
  card.state = dbCard.state !== undefined ? dbCard.state : 0;
  card.due = dbCard.due ? new Date(dbCard.due) : new Date();
  card.stability = dbCard.stability || 0;
  card.difficulty = dbCard.difficulty || 0;
  card.elapsed_days = dbCard.elapsed_days || 0;
  card.scheduled_days = dbCard.scheduled_days || 0;
  card.reps = dbCard.reps || 0;
  card.lapses = dbCard.lapses || 0;
  if (dbCard.last_review) {
    card.last_review = new Date(dbCard.last_review);
  }

  const now = new Date();
  const scheduling = f.repeat(card, now);
  
  let againState = scheduling[Rating.Again].card;
  let hardState = scheduling[Rating.Hard].card;
  let goodState = scheduling[Rating.Good].card;
  let easyState = scheduling[Rating.Easy].card;

  if (settings && settings.useFSRS === false) {
    const hardDays = settings.customHardDays || 1;
    const goodDays = settings.customGoodDays || 3;
    const easyDays = settings.customEasyDays || 7;
    
    hardState.due = new Date(now.getTime() + hardDays * 24 * 60 * 60 * 1000);
    goodState.due = new Date(now.getTime() + goodDays * 24 * 60 * 60 * 1000);
    easyState.due = new Date(now.getTime() + easyDays * 24 * 60 * 60 * 1000);
  }

  return {
    again: againState,
    hard: hardState,
    good: goodState,
    easy: easyState,
  };
};
