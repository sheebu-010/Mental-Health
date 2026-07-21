// LocalStorage manager for Serenity Journal

import { INITIAL_ENTRIES } from '../data/mockData';

const KEYS = {
  ENTRIES: 'serenity_journal_entries',
  THEME: 'serenity_theme',
  PIN: 'serenity_privacy_pin',
  IS_LOCKED: 'serenity_is_locked',
  STREAK: 'serenity_user_streak'
};

export const getStoredEntries = () => {
  try {
    const raw = localStorage.getItem(KEYS.ENTRIES);
    if (!raw) {
      localStorage.setItem(KEYS.ENTRIES, JSON.stringify(INITIAL_ENTRIES));
      return INITIAL_ENTRIES;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to read entries from storage:', err);
    return INITIAL_ENTRIES;
  }
};

export const saveEntries = (entries) => {
  try {
    localStorage.setItem(KEYS.ENTRIES, JSON.stringify(entries));
  } catch (err) {
    console.error('Failed to save entries to storage:', err);
  }
};

export const getStoredTheme = () => {
  return localStorage.getItem(KEYS.THEME) || 'dark';
};

export const saveStoredTheme = (theme) => {
  localStorage.setItem(KEYS.THEME, theme);
};

export const getStoredPin = () => {
  return localStorage.getItem(KEYS.PIN) || '1234';
};

export const saveStoredPin = (pin) => {
  localStorage.setItem(KEYS.PIN, pin);
};

export const calculateStreak = (entries) => {
  if (!entries || entries.length === 0) return 0;
  
  // Sort entries by date descending
  const sortedDates = [...entries]
    .map(e => new Date(e.date).toDateString())
    .filter((value, index, self) => self.indexOf(value) === index) // Unique dates
    .sort((a, b) => new Date(b) - new Date(a));

  if (sortedDates.length === 0) return 0;

  const todayStr = new Date().toDateString();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toDateString();

  // If latest entry is not today or yesterday, streak reset
  if (sortedDates[0] !== todayStr && sortedDates[0] !== yesterdayStr) {
    return 0;
  }

  let streak = 0;
  let currCheck = new Date(sortedDates[0]);

  for (let i = 0; i < sortedDates.length; i++) {
    const entryDate = new Date(sortedDates[i]);
    const diffDays = Math.round((currCheck - entryDate) / (1000 * 3600 * 24));
    
    if (diffDays === 0 || diffDays === 1) {
      streak++;
      currCheck = entryDate;
    } else {
      break;
    }
  }

  return streak;
};
