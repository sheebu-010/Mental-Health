import React, { useState } from 'react';
import { MOOD_TYPES, EMOTIONS, TRIGGERS } from '../data/mockData';
import { Smile, Zap, Battery, Droplet, Moon, ShieldAlert, CheckCircle2, Sparkles, Plus } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function MoodCheckin({ onSaveEntry, onSwitchToJournal }) {
  const [selectedMood, setSelectedMood] = useState(MOOD_TYPES[1]); // Default Calm
  const [selectedEmotions, setSelectedEmotions] = useState(['peaceful']);
  const [selectedTriggers, setSelectedTriggers] = useState([]);
  const [energy, setEnergy] = useState(6);
  const [stress, setStress] = useState(3);
  const [sleepHours, setSleepHours] = useState(7.5);
  const [waterGlasses, setWaterGlasses] = useState(6);
  const [note, setNote] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleEmotion = (id) => {
    if (selectedEmotions.includes(id)) {
      setSelectedEmotions(selectedEmotions.filter(e => e !== id));
    } else {
      setSelectedEmotions([...selectedEmotions, id]);
    }
  };

  const toggleTrigger = (name) => {
    if (selectedTriggers.includes(name)) {
      setSelectedTriggers(selectedTriggers.filter(t => t !== name));
    } else {
      setSelectedTriggers([...selectedTriggers, name]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newEntry = {
      id: 'entry-' + Date.now(),
      date: new Date().toISOString(),
      title: `${selectedMood.label} Check-In`,
      content: note || `Logged a ${selectedMood.label.toLowerCase()} mood check-in. Energy level at ${energy}/10 and stress level at ${stress}/10.`,
      moodId: selectedMood.id,
      moodScore: selectedMood.score,
      emotions: selectedEmotions,
      triggers: selectedTriggers,
      energy,
      stress,
      sleepHours,
      waterGlasses,
      gratitude: '',
      category: 'Mood Log',
      isFavorite: false,
      hasVoiceNote: false
    };

    onSaveEntry(newEntry);

    // Trigger visual confetti
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (err) {}

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(129, 140, 248, 0.12) 0%, rgba(52, 211, 153, 0.12) 100%)',
        border: '1px solid var(--card-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.2rem' }}>
            Daily Emotional Check-In 🌿
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
            How are you feeling right now in your mind and body? Take a gentle breath before answering.
          </p>
        </div>
        
        {savedSuccess && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'rgba(16, 185, 129, 0.2)',
            color: '#10b981',
            padding: '0.6rem 1.2rem',
            borderRadius: 'var(--radius-md)',
            fontWeight: '700',
            border: '1px solid rgba(16, 185, 129, 0.4)'
          }}>
            <CheckCircle2 size={20} />
            <span>Check-in saved to timeline!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* 1. Primary Mood Selector */}
        <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Smile size={20} color="var(--accent-primary)" />
            <span>Select Your Overall State</span>
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: '0.9rem'
          }}>
            {MOOD_TYPES.map(m => {
              const isSelected = selectedMood.id === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => setSelectedMood(m)}
                  style={{
                    padding: '1.1rem 0.8rem',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? m.bg : 'rgba(255, 255, 255, 0.03)',
                    border: `2px solid ${isSelected ? m.color : 'var(--card-border)'}`,
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.25s ease',
                    boxShadow: isSelected ? `0 6px 20px ${m.bg}` : 'none',
                    transform: isSelected ? 'scale(1.03)' : 'scale(1)'
                  }}
                >
                  <div style={{ fontSize: '2.4rem', marginBottom: '0.4rem', lineHeight: '1' }}>
                    {m.emoji}
                  </div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', color: isSelected ? m.text : 'var(--text-main)' }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Score: {m.score}/7
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Energy & Stress Metrics */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={19} color="#f59e0b" />
            <span>Energy & Stress Levels</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            {/* Energy Slider */}
            <div className="slider-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: '600' }}>
                <span style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Battery size={17} color="#10b981" /> Energy Level
                </span>
                <span style={{ color: '#10b981', fontWeight: '700' }}>{energy} / 10</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={energy} 
                onChange={(e) => setEnergy(parseInt(e.target.value))}
                className="custom-slider"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                <span>Exhausted</span>
                <span>Balanced</span>
                <span>Hyperactive</span>
              </div>
            </div>

            {/* Stress Slider */}
            <div className="slider-container">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: '600' }}>
                <span style={{ color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldAlert size={17} color="#f43f5e" /> Stress Level
                </span>
                <span style={{ color: '#f43f5e', fontWeight: '700' }}>{stress} / 10</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={stress} 
                onChange={(e) => setStress(parseInt(e.target.value))}
                className="custom-slider"
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                <span>Peaceful</span>
                <span>Moderate</span>
                <span>Severe</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Physical Wellness Signals */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Moon size={19} color="#818cf8" />
            <span>Physical Wellness Factors</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            {/* Sleep Hours */}
            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                Last Night Sleep (Hours)
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <input 
                  type="number"
                  step="0.5"
                  min="0"
                  max="16"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(parseFloat(e.target.value) || 0)}
                  className="form-input"
                  style={{ width: '120px' }}
                />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                  {sleepHours >= 7 ? '💚 Optimal Rest' : '⚠️ Light Rest'}
                </span>
              </div>
            </div>

            {/* Water Glasses */}
            <div>
              <label style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                Hydration (Glasses of Water)
              </label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(glass => (
                  <button
                    key={glass}
                    type="button"
                    onClick={() => setWaterGlasses(glass)}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: glass <= waterGlasses ? 'rgba(59, 130, 246, 0.25)' : 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${glass <= waterGlasses ? '#3b82f6' : 'var(--card-border)'}`,
                      color: glass <= waterGlasses ? '#60a5fa' : 'var(--text-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: '700'
                    }}
                  >
                    <Droplet size={14} fill={glass <= waterGlasses ? '#3b82f6' : 'none'} />
                  </button>
                ))}
                <span style={{ fontSize: '0.85rem', fontWeight: '600', marginLeft: '0.4rem', color: '#60a5fa' }}>
                  {waterGlasses} / 8
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Emotion Pills */}
        <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.8rem' }}>
            What specific emotions describe this feeling?
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {EMOTIONS.map(emo => {
              const isSel = selectedEmotions.includes(emo.id);
              return (
                <button
                  key={emo.id}
                  type="button"
                  onClick={() => toggleEmotion(emo.id)}
                  className={`pill ${isSel ? 'pill-selected' : 'pill-selectable'}`}
                >
                  <span>{isSel ? '✓' : '+'}</span>
                  <span>{emo.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Triggers Identification */}
        <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.8rem' }}>
            Any influencing factors or triggers today?
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {TRIGGERS.map(trig => {
              const isSel = selectedTriggers.includes(trig);
              return (
                <button
                  key={trig}
                  type="button"
                  onClick={() => toggleTrigger(trig)}
                  className={`pill ${isSel ? 'pill-selected' : 'pill-selectable'}`}
                  style={{
                    borderColor: isSel ? '#c084fc' : 'var(--card-border)',
                    background: isSel ? 'rgba(192, 132, 252, 0.2)' : 'rgba(255, 255, 255, 0.04)'
                  }}
                >
                  <span>{trig}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Quick Note */}
        <div className="glass-card" style={{ gridColumn: '1 / -1' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.6rem' }}>
            Optional Reflection Note
          </h3>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a few lines about what happened today or what is occupying your thoughts..."
            className="form-textarea"
            style={{ minHeight: '90px' }}
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onSwitchToJournal}
            >
              <Sparkles size={17} />
              <span>Expand to Full Journal Entry</span>
            </button>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.85rem 2rem' }}>
              <CheckCircle2 size={19} />
              <span>Save Mood Check-In</span>
            </button>
          </div>
        </div>

      </form>
    </div>
  );
}
