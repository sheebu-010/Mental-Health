import React from 'react';
import { LifeBuoy, PhoneCall, ShieldAlert, Heart, X, Wind } from 'lucide-react';

export default function CrisisModal({ onClose, onGoToCalm }) {
  const helplines = [
    { country: 'United States & Canada', number: '988 (Call or Text)', note: 'Suicide & Crisis Lifeline - 24/7 Free & Confidential' },
    { country: 'United Kingdom', number: '111 or 116 123', note: 'NHS Mental Health & Samaritans Helpline' },
    { country: 'India', number: '9152987821 / 112', note: 'KIRAN Mental Health Helpline' },
    { country: 'International Emergency', number: '112 / 911', note: 'Local Emergency Medical Services' }
  ];

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.82)',
      backdropFilter: 'blur(16px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 2000,
      padding: '1.5rem'
    }}>
      <div className="glass-card anim-fadeIn" style={{
        maxWidth: '580px',
        width: '100%',
        border: '1px solid rgba(244, 63, 94, 0.4)',
        background: 'rgba(20, 15, 25, 0.95)',
        position: 'relative',
        boxShadow: '0 0 50px rgba(244, 63, 94, 0.25)'
      }}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={22} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.2rem' }}>
          <div style={{ background: 'rgba(244, 63, 94, 0.2)', padding: '0.6rem', borderRadius: '50%', color: '#f43f5e' }}>
            <LifeBuoy size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#f43f5e' }}>
              Immediate Support & Helplines
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              You are not alone. If you feel unsafe or in distress, please reach out now.
            </p>
          </div>
        </div>

        {/* Immediate Calm Shortcut */}
        <div style={{
          background: 'rgba(129, 140, 248, 0.15)',
          border: '1px solid rgba(129, 140, 248, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '1.5rem'
        }}>
          <div>
            <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>Need to regulate your breathing first?</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Use our interactive Box Breathing circle</div>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => { onClose(); onGoToCalm(); }}
            style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
          >
            <Wind size={16} />
            <span>Open Calm Circle</span>
          </button>
        </div>

        {/* Helplines List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
          {helplines.map((h, i) => (
            <div key={i} style={{
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem'
            }}>
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontWeight: '600' }}>{h.country}</div>
                <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#f43f5e', margin: '0.1rem 0' }}>{h.number}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{h.note}</div>
              </div>
              <PhoneCall size={20} color="#f43f5e" />
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
          💙 All conversations with helpline support are 100% confidential and free of charge.
        </div>
      </div>
    </div>
  );
}
