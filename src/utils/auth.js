// Authentication & User Account Manager for Serenity

const KEYS = {
  USERS: 'serenity_registered_users',
  ACTIVE_USER: 'serenity_active_user'
};

const DEFAULT_DEMO_USER = {
  id: 'user-demo-123',
  name: 'Alex Morgan',
  email: 'demo@serenity.app',
  password: 'password123',
  avatar: '✨',
  joinedDate: new Date().toISOString(),
  isPremium: false
};

export const getStoredUsers = () => {
  try {
    const raw = localStorage.getItem(KEYS.USERS);
    if (!raw) {
      const initial = [DEFAULT_DEMO_USER];
      localStorage.setItem(KEYS.USERS, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    return [DEFAULT_DEMO_USER];
  }
};

export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(KEYS.ACTIVE_USER);
    if (!raw) {
      localStorage.setItem(KEYS.ACTIVE_USER, JSON.stringify(DEFAULT_DEMO_USER));
      return DEFAULT_DEMO_USER;
    }
    return JSON.parse(raw);
  } catch (e) {
    return DEFAULT_DEMO_USER;
  }
};

export const setCurrentUser = (user) => {
  if (user) {
    localStorage.setItem(KEYS.ACTIVE_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.ACTIVE_USER);
  }
};

export const registerUser = ({ name, email, password }) => {
  const users = getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const existing = users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (existing) {
    return { success: false, message: 'An account with this email address already exists.' };
  }

  const newUser = {
    id: 'user-' + Date.now(),
    name: name.trim(),
    email: normalizedEmail,
    password: password,
    avatar: '🌱',
    joinedDate: new Date().toISOString(),
    isPremium: false
  };

  users.push(newUser);
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  setCurrentUser(newUser);

  return { success: true, user: newUser };
};

export const loginUser = (email, password) => {
  const users = getStoredUsers();
  const normalizedEmail = email.trim().toLowerCase();

  const found = users.find(u => u.email.toLowerCase() === normalizedEmail);
  if (!found) {
    return { success: false, message: 'No account found with this email address.' };
  }

  if (found.password !== password) {
    return { success: false, message: 'Incorrect password. Please try again.' };
  }

  setCurrentUser(found);
  return { success: true, user: found };
};

export const logoutUser = () => {
  localStorage.removeItem(KEYS.ACTIVE_USER);
};

export const upgradeUser = (userId) => {
  const users = getStoredUsers();
  const updatedUsers = users.map(u => {
    if (u.id === userId) {
      return { ...u, isPremium: true };
    }
    return u;
  });
  localStorage.setItem(KEYS.USERS, JSON.stringify(updatedUsers));

  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    const updatedCur = { ...currentUser, isPremium: true };
    setCurrentUser(updatedCur);
    return updatedCur;
  }
  return null;
};
