import React, { useState } from 'react';
import { Lock, KeyRound, ShieldCheck, Sparkles } from 'lucide-react';

export default function PrivacyOverlay({ storedPin, onUnlock }) {
  const [pinInput, setPinInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleKeyPress = (num) => {
    if (pinInput.length < 4) {
      const nextPin = pinInput + num;
      setPinInput(nextPin);
      setErrorMsg('');

      if (nextPin.length === 4) {
        if (nextPin === storedPin) {
          onUnlock();
        } else {
          setErrorMsg('Incorrect PIN passcode. (Default: 1234)');
          setTimeout(() => setPinInput(''), 600);
        }
      }
    }
  };

  const handleClear = () => {
    setPinInput('');
    setErrorMsg('');
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'var(--bg-main)',
      backgroundImage: 'var(--bg-gradient)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 9999,
      padding: '1.5rem'
    }}>
      <div className="glass-card anim-fadeIn" style={{
        maxWidth: '400px',
        width: '100%',
        textAlign: 'center',
        padding: '2.5rem 1.5rem',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
      }}>
        
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'var(--accent-gradient)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.2rem auto',
          boxShadow: '0 8px 25px rgba(129, 140, 248, 0.4)'
        }}>
          <Lock size={30} color="#ffffff" />
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.3rem' }}>
          Journal Privacy Shield
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          Enter your 4-digit PIN passcode to unlock your personal entries.
        </p>

        {/* PIN Indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              style={{
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                border: '2px solid var(--accent-primary)',
                background: i < pinInput.length ? 'var(--accent-primary)' : 'transparent',
                transition: 'all 0.2s ease',
                boxShadow: i < pinInput.length ? '0 0 12px var(--accent-primary)' : 'none'
              }}
            />
          ))}
        </div>

        {errorMsg && (
          <div style={{ fontSize: '0.82rem', color: '#f43f5e', fontWeight: '700', marginBottom: '1rem' }}>
            {errorMsg}
          </div>
        )}

        {/* Numeric Keypad Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8rem', maxWidth: '260px', margin: '0 auto' }}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => (
            <button
              key={num}
              onClick={() => handleKeyPress(num.toString())}
              style={{
                height: '52px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-main)',
                fontSize: '1.3rem',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
              onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
            >
              {num}
            </button>
          ))}
          <button
            onClick={handleClear}
            style={{
              height: '52px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--card-border)',
              color: 'var(--text-subtle)',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Clear
          </button>
          <button
            onClick={() => handleKeyPress('0')}
            style={{
              height: '52px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid var(--card-border)',
              color: 'var(--text-main)',
              fontSize: '1.3rem',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            0
          </button>
          <div />
        </div>

        <div style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
          Tip: Default passcode is <strong>1234</strong>
        </div>

      </div>
    </div>
  );
}
