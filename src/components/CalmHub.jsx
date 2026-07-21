import React, { useState, useEffect, useRef } from 'react';
import { DAILY_AFFIRMATIONS } from '../data/mockData';
import { 
  Wind, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Eye, 
  Hand, 
  Ear, 
  Smile, 
  Heart,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export default function CalmHub() {
  // ---------------------------------------------------------------------------
  // 1. BREATHING EXERCISE STATE
  // ---------------------------------------------------------------------------
  const [breathMode, setBreathMode] = useState('box'); // 'box' or '478'
  const [isBreathing, setIsBreathing] = useState(false);
  const [breathPhase, setBreathPhase] = useState('Inhale'); // 'Inhale', 'Hold', 'Exhale', 'Pause'
  const [breathTimer, setBreathTimer] = useState(4);
  const [cycleCount, setCycleCount] = useState(0);

  const breathIntervalRef = useRef(null);

  // Box Breathing: Inhale 4s, Hold 4s, Exhale 4s, Hold 4s
  // 4-7-8: Inhale 4s, Hold 7s, Exhale 8s, Pause 0s
  useEffect(() => {
    if (!isBreathing) {
      if (breathIntervalRef.current) clearInterval(breathIntervalRef.current);
      return;
    }

    breathIntervalRef.current = setInterval(() => {
      setBreathTimer((prev) => {
        if (prev > 1) return prev - 1;

        // Transition Phase when timer hits 1 -> 0
        if (breathMode === 'box') {
          if (breathPhase === 'Inhale') { setBreathPhase('Hold'); return 4; }
          if (breathPhase === 'Hold') { setBreathPhase('Exhale'); return 4; }
          if (breathPhase === 'Exhale') { setBreathPhase('Pause'); return 4; }
          if (breathPhase === 'Pause') { 
            setBreathPhase('Inhale'); 
            setCycleCount(c => c + 1);
            return 4; 
          }
        } else {
          // 4-7-8 Mode
          if (breathPhase === 'Inhale') { setBreathPhase('Hold'); return 7; }
          if (breathPhase === 'Hold') { setBreathPhase('Exhale'); return 8; }
          if (breathPhase === 'Exhale') { 
            setBreathPhase('Inhale'); 
            setCycleCount(c => c + 1);
            return 4; 
          }
        }
        return 4;
      });
    }, 1000);

    return () => clearInterval(breathIntervalRef.current);
  }, [isBreathing, breathPhase, breathMode]);

  const handleStartBreathing = () => {
    setIsBreathing(true);
    setBreathPhase('Inhale');
    setBreathTimer(4);
  };

  const handleResetBreathing = () => {
    setIsBreathing(false);
    setBreathPhase('Inhale');
    setBreathTimer(4);
    setCycleCount(0);
  };

  // ---------------------------------------------------------------------------
  // 2. 5-4-3-2-1 GROUNDING TECHNIQUE STATE
  // ---------------------------------------------------------------------------
  const [groundingStep, setGroundingStep] = useState(0);

  const groundingSteps = [
    { num: 5, action: 'Acknowledge 5 things you can SEE around you', icon: Eye, detail: 'Look at a pattern on the wall, light reflecting on a surface, or an object nearby.' },
    { num: 4, action: 'Acknowledge 4 things you can TOUCH', icon: Hand, detail: 'Feel your feet on the ground, the texture of your clothes, or a cool desk surface.' },
    { num: 3, action: 'Acknowledge 3 things you can HEAR', icon: Ear, detail: 'Listen for distant traffic, a fan humming, or your own breathing.' },
    { num: 2, action: 'Acknowledge 2 things you can SMELL', icon: Smile, detail: 'Notice fresh air, coffee aroma, or scent of your soap/perfume.' },
    { num: 1, action: 'Acknowledge 1 thing you can TASTE', icon: Heart, detail: 'Notice the lingering taste of mint, tea, or take a gentle sip of water.' }
  ];

  // ---------------------------------------------------------------------------
  // 3. AMBIENT SOUND MACHINE (WEB AUDIO API SYNTHESIZER)
  // ---------------------------------------------------------------------------
  const [activeSound, setActiveSound] = useState(null); // 'rain', 'waves', 'binaural'
  const [volume, setVolume] = useState(0.5);
  const audioCtxRef = useRef(null);
  const noiseNodeRef = useRef(null);
  const gainNodeRef = useRef(null);

  const toggleSound = (type) => {
    if (activeSound === type) {
      // Stop Audio
      stopAudio();
      setActiveSound(null);
    } else {
      stopAudio();
      startAudio(type);
      setActiveSound(type);
    }
  };

  const startAudio = (type) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);

      if (type === 'rain') {
        // Pink / White Noise for Rain
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          data[i] = (b0 + b1) * 0.1;
        }
      } else if (type === 'waves') {
        // Brown Noise for Ocean Waves
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = data[i];
          data[i] *= 3.5;
        }
      } else {
        // Soft Sine Wave Binaural Tone
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(volume * 0.2, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        noiseNodeRef.current = osc;
        gainNodeRef.current = gain;
        return;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(volume * 0.2, ctx.currentTime);

      noise.connect(gainNode);
      gainNode.connect(ctx.destination);
      noise.start();

      noiseNodeRef.current = noise;
      gainNodeRef.current = gainNode;
    } catch (err) {
      console.warn('Audio Synthesis Error:', err);
    }
  };

  const stopAudio = () => {
    if (noiseNodeRef.current) {
      try { noiseNodeRef.current.stop(); } catch (e) {}
    }
    if (audioCtxRef.current) {
      try { audioCtxRef.current.close(); } catch (e) {}
    }
  };

  // ---------------------------------------------------------------------------
  // 4. AFFIRMATIONS STATE
  // ---------------------------------------------------------------------------
  const [affIndex, setAffIndex] = useState(0);

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* 1. BREATHING SANCTUARY */}
      <div className="glass-card" style={{ textCenter: 'center', padding: '2rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.4rem 1rem', borderRadius: 'var(--radius-full)', background: 'rgba(52, 211, 153, 0.15)', color: '#34d399', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.8rem' }}>
            <Wind size={16} /> Guided Breath Regulator
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '800', marginBottom: '0.4rem' }}>
            Slow Down & Recenter
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
            Focus on the expanding ring. Deep diaphragmatic breathing activates the body's natural relaxation response.
          </p>

          {/* Mode Selector */}
          <div style={{ display: 'inline-flex', background: 'rgba(0, 0, 0, 0.2)', padding: '0.3rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--card-border)', marginBottom: '2rem' }}>
            <button
              onClick={() => { setBreathMode('box'); handleResetBreathing(); }}
              style={{
                padding: '0.45rem 1.2rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: breathMode === 'box' ? 'var(--accent-gradient)' : 'transparent',
                color: breathMode === 'box' ? '#fff' : 'var(--text-muted)',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Box Breathing (4-4-4-4)
            </button>
            <button
              onClick={() => { setBreathMode('478'); handleResetBreathing(); }}
              style={{
                padding: '0.45rem 1.2rem',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: breathMode === '478' ? 'var(--accent-gradient)' : 'transparent',
                color: breathMode === '478' ? '#fff' : 'var(--text-muted)',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Deep Rest (4-7-8)
            </button>
          </div>

          {/* Visual Breathing Ring */}
          <div style={{ position: 'relative', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '1rem 0' }}>
            <div
              style={{
                width: '160px',
                height: '160px',
                borderRadius: '50%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 1s ease-in-out',
                transform: breathPhase === 'Inhale' ? 'scale(1.35)' : breathPhase === 'Hold' ? 'scale(1.35)' : 'scale(1)',
                background: breathPhase === 'Inhale' ? 'rgba(129, 140, 248, 0.25)' : breathPhase === 'Hold' ? 'rgba(192, 132, 252, 0.3)' : 'rgba(52, 211, 153, 0.18)',
                border: `3px solid ${breathPhase === 'Inhale' ? '#818cf8' : breathPhase === 'Hold' ? '#c084fc' : '#34d399'}`,
                boxShadow: breathPhase === 'Inhale' ? '0 0 40px rgba(129, 140, 248, 0.5)' : '0 0 20px rgba(52, 211, 153, 0.3)'
              }}
            >
              <span style={{ fontSize: '1.25rem', fontWeight: '800', textTransform: 'uppercase', color: 'var(--text-main)', letterSpacing: '0.05em' }}>
                {isBreathing ? breathPhase : 'Ready'}
              </span>
              {isBreathing && (
                <span style={{ fontSize: '2.2rem', fontWeight: '800', marginTop: '0.2rem', color: 'var(--text-main)' }}>
                  {breathTimer}s
                </span>
              )}
            </div>
          </div>

          {/* Breathing Controls */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', marginTop: '1rem' }}>
            {!isBreathing ? (
              <button className="btn btn-primary" onClick={handleStartBreathing} style={{ padding: '0.8rem 2rem' }}>
                <Play size={18} />
                <span>Begin Session</span>
              </button>
            ) : (
              <button className="btn btn-secondary" onClick={() => setIsBreathing(false)}>
                <Pause size={18} />
                <span>Pause</span>
              </button>
            )}

            <button className="btn btn-secondary btn-icon" onClick={handleResetBreathing} title="Reset">
              <RotateCcw size={18} />
            </button>
          </div>

          {cycleCount > 0 && (
            <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: '#34d399', fontWeight: '600' }}>
              ✓ Completed {cycleCount} full breath cycle{cycleCount > 1 ? 's' : ''}
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* 2. 5-4-3-2-1 GROUNDING WIZARD */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <ShieldCheck size={20} color="var(--accent-primary)" />
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>5-4-3-2-1 Grounding Technique</h3>
            </div>

            {groundingStep < 5 ? (
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--card-border)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                minHeight: '160px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
              }}>
                <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-primary)', marginBottom: '0.3rem' }}>
                  Step {groundingStep + 1} of 5
                </div>
                <div style={{ fontSize: '1rem', fontWeight: '700', marginBottom: '0.5rem' }}>
                  {groundingSteps[groundingStep].action}
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  {groundingSteps[groundingStep].detail}
                </p>
              </div>
            ) : (
              <div style={{
                background: 'rgba(16, 185, 129, 0.15)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                textAlign: 'center'
              }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.4rem' }}>🌸</div>
                <h4 style={{ color: '#10b981', fontWeight: '700', marginBottom: '0.3rem' }}>Grounding Complete!</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  Notice how your mind feels a bit more anchored to the present moment.
                </p>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem' }}>
            <button
              className="btn btn-secondary"
              onClick={() => setGroundingStep(0)}
              style={{ fontSize: '0.82rem' }}
            >
              Reset Guide
            </button>

            {groundingStep < 5 && (
              <button
                className="btn btn-primary"
                onClick={() => setGroundingStep(s => s + 1)}
                style={{ fontSize: '0.85rem' }}
              >
                <span>Next Step</span>
                <ChevronRight size={16} />
              </button>
            )}
          </div>
        </div>

        {/* 3. AMBIENT SOUND GENERATOR */}
        <div className="glass-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Volume2 size={20} color="var(--accent-secondary)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Ambient Sound Generator</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {[
              { id: 'rain', label: 'Gentle Rain White Noise', icon: '🌧️' },
              { id: 'waves', label: 'Ocean Waves Brown Noise', icon: '🌊' },
              { id: 'binaural', label: 'Calm Binaural Pulse (220Hz)', icon: '🎵' }
            ].map(snd => {
              const isPlaying = activeSound === snd.id;
              return (
                <button
                  key={snd.id}
                  onClick={() => toggleSound(snd.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1.1rem',
                    borderRadius: 'var(--radius-md)',
                    background: isPlaying ? 'rgba(45, 212, 191, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${isPlaying ? 'var(--accent-secondary)' : 'var(--card-border)'}`,
                    color: 'var(--text-main)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ fontSize: '1.2rem' }}>{snd.icon}</span>
                    <span>{snd.label}</span>
                  </div>
                  {isPlaying ? <Pause size={18} color="var(--accent-secondary)" /> : <Play size={18} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. DAILY AFFIRMATION DECK */}
        <div className="glass-card" style={{ gridColumn: '1 / -1', background: 'linear-gradient(135deg, rgba(129, 140, 248, 0.1) 0%, rgba(192, 132, 252, 0.1) 100%)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <Sparkles size={24} color="#c084fc" />
              <div>
                <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '700', color: '#c084fc' }}>
                  Daily Affirmation Card
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: '700', fontStyle: 'italic', marginTop: '0.2rem' }}>
                  "{DAILY_AFFIRMATIONS[affIndex].text}"
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                  — {DAILY_AFFIRMATIONS[affIndex].author}
                </div>
              </div>
            </div>

            <button
              className="btn btn-secondary"
              onClick={() => setAffIndex((prev) => (prev + 1) % DAILY_AFFIRMATIONS.length)}
              style={{ fontSize: '0.85rem' }}
            >
              Shuffle Card
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
