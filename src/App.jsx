import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MoodCheckin from './components/MoodCheckin';
import JournalEditor from './components/JournalEditor';
import CalmHub from './components/CalmHub';
import Insights from './components/Insights';
import Timeline from './components/Timeline';
import CrisisModal from './components/CrisisModal';
import AuthModal from './components/AuthModal';
import DoctorBooking from './components/DoctorBooking';

import { 
  getStoredEntries, 
  saveEntries, 
  getStoredTheme, 
  saveStoredTheme, 
  calculateStreak 
} from './utils/storage';

import { getCurrentUser, logoutUser, upgradeUser } from './utils/auth';

export default function App() {
  const [activeTab, setActiveTab] = useState('journal');
  const [theme, setTheme] = useState(getStoredTheme());
  const [entries, setEntries] = useState(getStoredEntries());
  const [showCrisis, setShowCrisis] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [currentUser, setCurrentUser] = useState(getCurrentUser());
  const [bookedSessions, setBookedSessions] = useState(() => {
    try {
      const saved = localStorage.getItem('serenity_booked_sessions');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Apply Theme Data Attribute to Root Document Body
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveStoredTheme(theme);
  }, [theme]);

  // Sync entries to local storage
  useEffect(() => {
    saveEntries(entries);
  }, [entries]);

  // Sync booked sessions
  useEffect(() => {
    localStorage.setItem('serenity_booked_sessions', JSON.stringify(bookedSessions));
  }, [bookedSessions]);

  // Filter entries to show user-specific data dynamically
  const userEntries = entries.filter(e => {
    if (!currentUser) {
      return e.userId === 'guest' || !e.userId;
    }
    // Show mock entries on demo account, otherwise show only user's entries
    if (currentUser.id === 'user-demo-123') {
      return e.userId === 'user-demo-123' || !e.userId;
    }
    return e.userId === currentUser.id;
  });

  const streakCount = calculateStreak(userEntries);

  // Add new entry
  const handleSaveEntry = (newEntry) => {
    const entryWithUser = {
      ...newEntry,
      userId: currentUser ? currentUser.id : 'guest'
    };
    const updated = [entryWithUser, ...entries];
    setEntries(updated);
  };

  // Delete entry
  const handleDeleteEntry = (id) => {
    if (window.confirm('Are you sure you want to delete this journal entry?')) {
      const updated = entries.filter(e => e.id !== id);
      setEntries(updated);
    }
  };

  // Toggle favorite
  const handleToggleFavorite = (id) => {
    const updated = entries.map(e => {
      if (e.id === id) {
        return { ...e, isFavorite: !e.isFavorite };
      }
      return e;
    });
    setEntries(updated);
  };

  const handleLogout = () => {
    logoutUser();
    setCurrentUser(null);
  };

  const handleUpgradeUser = () => {
    if (currentUser) {
      const updatedUser = upgradeUser(currentUser.id);
      setCurrentUser(updatedUser);
    }
  };

  const handleBookSession = (session) => {
    setBookedSessions([session, ...bookedSessions]);
  };

  return (
    <div className="app-container">
      
      {/* Emergency Crisis Modal */}
      {showCrisis && (
        <CrisisModal
          onClose={() => setShowCrisis(false)}
          onGoToCalm={() => setActiveTab('calm')}
        />
      )}

      {/* Auth Modal (Login / Sign Up) */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuthSuccess={(user) => setCurrentUser(user)}
      />

      {/* Main App Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        setTheme={setTheme}
        streakCount={streakCount}
        currentUser={currentUser}
        onOpenAuth={() => setShowAuthModal(true)}
        onLogout={handleLogout}
        onOpenCrisis={() => setShowCrisis(true)}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {activeTab === 'journal' && (
          <JournalEditor onSaveEntry={handleSaveEntry} />
        )}

        {activeTab === 'mood' && (
          <MoodCheckin
            onSaveEntry={handleSaveEntry}
            onSwitchToJournal={() => setActiveTab('journal')}
          />
        )}

        {activeTab === 'calm' && (
          <CalmHub />
        )}

        {activeTab === 'therapy' && (
          <DoctorBooking
            currentUser={currentUser}
            onOpenAuth={() => setShowAuthModal(true)}
            onUpgradeUser={handleUpgradeUser}
            onBookSession={handleBookSession}
            bookedSessions={bookedSessions}
          />
        )}

        {activeTab === 'insights' && (
          <Insights entries={userEntries} streakCount={streakCount} currentUser={currentUser} />
        )}

        {activeTab === 'history' && (
          <Timeline
            entries={userEntries}
            onDeleteEntry={handleDeleteEntry}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '1.5rem 0',
        color: 'var(--text-subtle)',
        fontSize: '0.82rem',
        borderTop: '1px solid var(--card-border)',
        marginTop: '2rem'
      }}>
        <p><strong>Serenity</strong> • Mindful Journaling & Emotional Wellbeing</p>
        <p style={{ marginTop: '0.2rem', opacity: 0.8 }}>
          Your privacy is protected. All data is saved securely in your browser local storage.
        </p>
      </footer>
    </div>
  );
}
