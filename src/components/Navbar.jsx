import React, { useState } from 'react';
import { 
  Sparkles, 
  BookOpen, 
  Smile, 
  Wind, 
  BarChart3, 
  History, 
  LifeBuoy, 
  Palette, 
  Flame,
  User,
  LogOut,
  LogIn,
  Stethoscope
} from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  theme, 
  setTheme, 
  streakCount, 
  currentUser,
  onOpenAuth,
  onLogout,
  onOpenCrisis 
}) {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 18) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  };

  const navItems = [
    { id: 'journal', label: 'Journal Studio', icon: BookOpen },
    { id: 'mood', label: 'Mood Check-In', icon: Smile },
    { id: 'calm', label: 'Calm Sanctuary', icon: Wind },
    { id: 'therapy', label: 'Consult Therapy', icon: Stethoscope },
    { id: 'insights', label: 'Insights & Analytics', icon: BarChart3 },
    { id: 'history', label: 'Timeline', icon: History }
  ];

  const themes = [
    { id: 'dark', name: 'Midnight Velvet', color: '#818cf8' },
    { id: 'sage', name: 'Serene Sage', color: '#34d399' },
    { id: 'lavender', name: 'Lavender Cloud', color: '#c084fc' },
    { id: 'light', name: 'Dawn Serenity', color: '#3b82f6' }
  ];

  return (
    <header className="glass-card" style={{ padding: '1.25rem 1.5rem', marginBottom: '0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand & Greeting */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: '16px',
            background: 'var(--accent-gradient)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(129, 140, 248, 0.4)'
          }}>
            <Sparkles size={26} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ 
                fontSize: '1.4rem', 
                fontWeight: '800', 
                letterSpacing: '-0.02em',
                background: 'var(--accent-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Serenity
              </h1>
              <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.08)', color: 'var(--text-muted)' }}>
                v1.2
              </span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: '500' }}>
              {getGreeting()}, {currentUser ? currentUser.name.split(' ')[0] : 'Mindful Guest'}
            </p>
          </div>
        </div>

        {/* Action Widgets */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Streak Counter */}
          <div 
            title="Current Mindfulness Streak"
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.4rem', 
              padding: '0.5rem 0.9rem', 
              borderRadius: 'var(--radius-full)', 
              background: 'rgba(245, 158, 11, 0.12)',
              border: '1px solid rgba(245, 158, 11, 0.3)',
              color: '#f59e0b',
              fontWeight: '700',
              fontSize: '0.88rem'
            }}
          >
            <Flame size={18} fill="#f59e0b" />
            <span>{streakCount} Day Streak</span>
          </div>

          {/* User Account / Profile Badge */}
          {currentUser ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.8rem',
                  borderRadius: 'var(--radius-full)',
                  background: currentUser.isPremium ? 'rgba(192, 132, 252, 0.15)' : 'rgba(129, 140, 248, 0.15)',
                  border: `1px solid ${currentUser.isPremium ? '#c084fc' : 'var(--accent-primary)'}`,
                  color: 'var(--text-main)',
                  fontWeight: '700',
                  fontSize: '0.85rem',
                  cursor: 'pointer'
                }}
              >
                <span>{currentUser.avatar || '🌱'}</span>
                <span>{currentUser.name}</span>
                {currentUser.isPremium && (
                  <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '8px', background: '#c084fc', color: '#fff', fontWeight: '800' }}>
                    PRO
                  </span>
                )}
              </button>

              {showUserMenu && (
                <div style={{
                  position: 'absolute',
                  top: '120%',
                  right: 0,
                  width: '200px',
                  background: 'var(--card-bg)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid var(--card-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.75rem',
                  boxShadow: 'var(--glass-glow)',
                  zIndex: 100
                }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-main)' }}>
                    {currentUser.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginBottom: '0.8rem' }}>
                    {currentUser.email}
                  </div>

                  <button
                    onClick={() => {
                      onLogout();
                      setShowUserMenu(false);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(244, 63, 94, 0.15)',
                      border: '1px solid rgba(244, 63, 94, 0.3)',
                      color: '#f43f5e',
                      fontWeight: '700',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <LogOut size={14} />
                    <span>Log Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              className="btn btn-primary"
              onClick={onOpenAuth}
              style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
            >
              <LogIn size={16} />
              <span>Log In / Sign Up</span>
            </button>
          )}

          {/* Theme Dropdown */}
          <div style={{ position: 'relative' }}>
            <button 
              className="btn btn-secondary btn-icon"
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              title="Change Theme Palette"
            >
              <Palette size={19} />
            </button>

            {showThemeMenu && (
              <div style={{
                position: 'absolute',
                top: '120%',
                right: 0,
                width: '180px',
                background: 'var(--card-bg)',
                backdropFilter: 'blur(20px)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-md)',
                padding: '0.5rem',
                boxShadow: 'var(--glass-glow)',
                zIndex: 100
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--text-subtle)', padding: '0.3rem 0.6rem', textTransform: 'uppercase' }}>
                  Select Theme
                </div>
                {themes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setTheme(t.id);
                      setShowThemeMenu(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      background: theme === t.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                      border: 'none',
                      color: 'var(--text-main)',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem'
                    }}
                  >
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: t.color }}></span>
                    {t.name}
                  </button>
                ))}
              </div>
            )}
          </div>


          {/* Immediate Crisis Support Button */}
          <button 
            className="btn btn-danger"
            onClick={onOpenCrisis}
            style={{ padding: '0.5rem 0.9rem', fontSize: '0.85rem' }}
          >
            <LifeBuoy size={16} />
            <span>Crisis Support</span>
          </button>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <nav style={{
        marginTop: '1.25rem',
        display: 'flex',
        gap: '0.5rem',
        overflowX: 'auto',
        paddingBottom: '0.2rem'
      }}>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.65rem 1.1rem',
                borderRadius: 'var(--radius-md)',
                background: isActive ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.04)',
                border: isActive ? 'none' : '1px solid var(--card-border)',
                color: isActive ? '#ffffff' : 'var(--text-muted)',
                fontWeight: isActive ? '700' : '500',
                fontSize: '0.9rem',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap',
                boxShadow: isActive ? '0 4px 15px rgba(99, 102, 241, 0.3)' : 'none'
              }}
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
