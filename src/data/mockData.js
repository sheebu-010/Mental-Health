// Initial mock journal entries and health data for Serenity

export const MOOD_TYPES = [
  { id: 'radiant', label: 'Radiant', emoji: '✨', score: 7, color: 'var(--mood-radiant)', bg: 'rgba(255, 215, 0, 0.15)', text: '#d97706' },
  { id: 'calm', label: 'Serene & Calm', emoji: '🌿', score: 6, color: 'var(--mood-calm)', bg: 'rgba(52, 211, 153, 0.15)', text: '#059669' },
  { id: 'content', label: 'Content', emoji: '😊', score: 5, color: 'var(--mood-content)', bg: 'rgba(96, 165, 250, 0.15)', text: '#2563eb' },
  { id: 'neutral', label: 'Neutral / Okay', emoji: '😐', score: 4, color: 'var(--mood-neutral)', bg: 'rgba(148, 163, 184, 0.15)', text: '#475569' },
  { id: 'anxious', label: 'Anxious / Restless', emoji: '🌀', score: 3, color: 'var(--mood-anxious)', bg: 'rgba(251, 146, 60, 0.15)', text: '#ea580c' },
  { id: 'down', label: 'Low / Sad', emoji: '🌧️', score: 2, color: 'var(--mood-down)', bg: 'rgba(167, 139, 250, 0.15)', text: '#7c3aed' },
  { id: 'exhausted', label: 'Overwhelmed', emoji: '⚡', score: 1, color: 'var(--mood-exhausted)', bg: 'rgba(244, 63, 94, 0.15)', text: '#e11d48' },
];

export const EMOTIONS = [
  { id: 'grateful', label: 'Grateful', category: 'positive' },
  { id: 'hopeful', label: 'Hopeful', category: 'positive' },
  { id: 'peaceful', label: 'Peaceful', category: 'positive' },
  { id: 'loved', label: 'Loved', category: 'positive' },
  { id: 'proud', label: 'Proud', category: 'positive' },
  { id: 'focused', label: 'Focused', category: 'positive' },
  { id: 'reflective', label: 'Reflective', category: 'neutral' },
  { id: 'nostalgic', label: 'Nostalgic', category: 'neutral' },
  { id: 'tired', label: 'Tired', category: 'low-energy' },
  { id: 'restless', label: 'Restless', category: 'high-energy' },
  { id: 'lonely', label: 'Lonely', category: 'vulnerable' },
  { id: 'anxious', label: 'Anxious', category: 'vulnerable' },
  { id: 'overwhelmed', label: 'Overwhelmed', category: 'vulnerable' },
  { id: 'uncertain', label: 'Uncertain', category: 'neutral' }
];

export const TRIGGERS = [
  'Work & Deadlines',
  'Relationships',
  'Family',
  'Health & Body',
  'Sleep Quality',
  'Weather / Environment',
  'Social Media',
  'Finances',
  'Personal Growth'
];

export const DAILY_PROMPTS = [
  "What is one small thing that brought you warmth or comfort today?",
  "Describe a feeling you are ready to gently breathe out and release.",
  "What would you say to a close friend if they felt the way you feel right now?",
  "Name three things in your surroundings right now that you feel thankful for.",
  "What boundary did you protect today, or wish you had protected?",
  "What is something you accomplished today, no matter how small?"
];

export const DAILY_AFFIRMATIONS = [
  { text: "My feelings are valid, but they do not control my future.", author: "Mindful Reminder" },
  { text: "I am worthy of peace, rest, and self-compassion without needing to earn it.", author: "Daily Serenity" },
  { text: "I take things one moment, one breath, and one step at a time.", author: "Grounding Thought" },
  { text: "It is okay to pause, disconnect, and recharge my energy.", author: "Gentle Reflection" },
  { text: "I am growing at my own natural pace, and that is enough.", author: "Mindful Wisdom" }
];

// Helper to build recent dates
const getPastDateStr = (daysAgo) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
};

export const INITIAL_ENTRIES = [
  {
    id: 'entry-1',
    date: getPastDateStr(0),
    title: 'A Calmer Afternoon',
    content: 'Took a 20-minute walk through the park after lunch. The cool breeze helped clear my head after a hectic morning meeting. Practiced deep breathing for 5 minutes when I came back.',
    moodId: 'calm',
    moodScore: 6,
    emotions: ['peaceful', 'hopeful', 'reflective'],
    triggers: ['Work & Deadlines', 'Weather / Environment'],
    energy: 7,
    stress: 3,
    sleepHours: 7.5,
    waterGlasses: 6,
    gratitude: 'The warm sunlight filtering through the trees during my walk.',
    category: 'Daily Reflection',
    isFavorite: true,
    hasVoiceNote: false
  },
  {
    id: 'entry-2',
    date: getPastDateStr(1),
    title: 'Evening Reflection & Gratitude',
    content: 'Felt a bit overwhelmed during the mid-day crunch, but managed to break tasks down into smaller steps. Cooking dinner with music helped me unwind completely.',
    moodId: 'content',
    moodScore: 5,
    emotions: ['grateful', 'focused'],
    triggers: ['Work & Deadlines'],
    energy: 5,
    stress: 5,
    sleepHours: 6.8,
    waterGlasses: 5,
    gratitude: 'Finished the monthly project draft and enjoyed homemade pasta.',
    category: 'Gratitude Journal',
    isFavorite: false,
    hasVoiceNote: true
  },
  {
    id: 'entry-3',
    date: getPastDateStr(2),
    title: 'Restless Thoughts',
    content: 'Struggled to sleep last night because of lingering worries about upcoming deadlines. Reminded myself that worrying about tomorrow steals today’s energy.',
    moodId: 'anxious',
    moodScore: 3,
    emotions: ['anxious', 'restless', 'tired'],
    triggers: ['Work & Deadlines', 'Sleep Quality'],
    energy: 4,
    stress: 8,
    sleepHours: 5.2,
    waterGlasses: 4,
    gratitude: 'A comforting cup of chamomile tea in the evening.',
    category: 'Thought Dump',
    isFavorite: false,
    hasVoiceNote: false
  },
  {
    id: 'entry-4',
    date: getPastDateStr(3),
    title: 'Radiant Saturday Morning',
    content: 'Woke up early naturally! Caught up with an old friend over coffee and spent two hours reading outside. Truly feeling energized and deeply connected.',
    moodId: 'radiant',
    moodScore: 7,
    emotions: ['loved', 'hopeful', 'grateful', 'peaceful'],
    triggers: ['Relationships', 'Personal Growth'],
    energy: 9,
    stress: 2,
    sleepHours: 8.5,
    waterGlasses: 8,
    gratitude: 'Meaningful conversations and sunshine.',
    category: 'Small Wins',
    isFavorite: true,
    hasVoiceNote: false
  },
  {
    id: 'entry-5',
    date: getPastDateStr(4),
    title: 'Slow Sunday & Recharging',
    content: 'Spent most of the day offline. Did 15 minutes of box breathing and journaled about goals for the coming week. Feeling steady and centered.',
    moodId: 'calm',
    moodScore: 6,
    emotions: ['peaceful', 'focused', 'reflective'],
    triggers: ['Personal Growth'],
    energy: 7,
    stress: 3,
    sleepHours: 8.0,
    waterGlasses: 7,
    gratitude: 'Quiet morning stillness and good books.',
    category: 'Daily Reflection',
    isFavorite: false,
    hasVoiceNote: false
  }
];
