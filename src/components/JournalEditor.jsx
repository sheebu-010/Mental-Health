import React, { useState, useEffect } from 'react';
import { DAILY_PROMPTS, MOOD_TYPES } from '../data/mockData';
import { 
  Sparkles, 
  RefreshCw, 
  Mic, 
  MicOff, 
  Heart, 
  Tag, 
  Save, 
  Info,
  Smile,
  Bold,
  Italic,
  Quote,
  List,
  Wind,
  Plus,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function JournalEditor({ onSaveEntry }) {
  const [promptIndex, setPromptIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [gratitude, setGratitude] = useState('');
  const [category, setCategory] = useState('Daily Reflection');
  const [moodId, setMoodId] = useState('calm');
  const [isFavorite, setIsFavorite] = useState(false);

  const SANCTUARY_HEADINGS = [
    "Welcome to Your Mindful Sanctuary",
    "Witness Your Inner Landscape Without Judgment",
    "Pause, Take a Deep Breath, and Express Freely",
    "Honor Your Growth and Release Heavy Thoughts"
  ];
  
  // Custom Tag System
  const [customTags, setCustomTags] = useState(['mindful']);
  const [tagInput, setTagInput] = useState('');

  // Voice Recording Simulator State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecordedVoice, setHasRecordedVoice] = useState(false);
  const [recordingTimerId, setRecordingTimerId] = useState(null);

  const categories = [
    'Daily Reflection',
    'Gratitude Journal',
    'Thought Dump',
    'Worry Container',
    'Small Wins'
  ];

  const handleNextPrompt = () => {
    setPromptIndex((prev) => (prev + 1) % DAILY_PROMPTS.length);
  };

  const handleApplyPrompt = () => {
    const promptText = DAILY_PROMPTS[promptIndex];
    if (!content.includes(promptText)) {
      setContent((prev) => (prev ? `${prev}\n\nPrompt: ${promptText}\n` : `Prompt: ${promptText}\n`));
    }
  };

  // Text Formatting Toolbar Helpers
  const insertFormat = (type) => {
    const textarea = document.getElementById('journal-textarea');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;
    const selectedText = text.substring(start, end);
    let replacement = '';

    switch (type) {
      case 'bold':
        replacement = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        replacement = `*${selectedText || 'italic text'}*`;
        break;
      case 'quote':
        replacement = `\n> ${selectedText || 'quote text'}\n`;
        break;
      case 'list':
        replacement = `\n- ${selectedText || 'list item'}\n`;
        break;
      case 'breathe':
        replacement = ` [Breathe In... Hold... Breathe Out] `;
        break;
      default:
        return;
    }

    const newContent = text.substring(0, start) + replacement + text.substring(end);
    setContent(newContent);
    
    // Reset focus
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + replacement.length, start + replacement.length);
    }, 50);
  };

  const toggleRecording = () => {
    if (isRecording) {
      clearInterval(recordingTimerId);
      setIsRecording(false);
      setHasRecordedVoice(true);
      setContent((prev) => prev + " [Voice Note Attached: 0:15 - 'Reflecting on peace and letting go of minor stress today.']");
    } else {
      setIsRecording(true);
      setRecordingTime(0);
      const timer = setInterval(() => {
        setRecordingTime((t) => t + 1);
      }, 1000);
      setRecordingTimerId(timer);
    }
  };

  const addTag = (e) => {
    e.preventDefault();
    const clean = tagInput.trim().toLowerCase();
    if (clean && !customTags.includes(clean)) {
      setCustomTags([...customTags, clean]);
      setTagInput('');
    }
  };

  const removeTag = (tToRemove) => {
    setCustomTags(customTags.filter(t => t !== tToRemove));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title && !content) return;

    const currentMood = MOOD_TYPES.find(m => m.id === moodId) || MOOD_TYPES[1];

    const newEntry = {
      id: 'entry-' + Date.now(),
      date: new Date().toISOString(),
      title: title || `${category} - ${new Date().toLocaleDateString()}`,
      content: content || 'Empty entry',
      moodId: currentMood.id,
      moodScore: currentMood.score,
      emotions: [currentMood.id, ...customTags],
      triggers: [],
      energy: 7,
      stress: 3,
      sleepHours: 7.5,
      waterGlasses: 6,
      gratitude: gratitude,
      category: category,
      isFavorite: isFavorite,
      hasVoiceNote: hasRecordedVoice
    };

    onSaveEntry(newEntry);

    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    } catch (e) {}

    // Reset Form
    setTitle('');
    setContent('');
    setGratitude('');
    setHasRecordedVoice(false);
    setCustomTags(['mindful']);
  };

  // Text Analytics
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  const charCount = content.length;
  const readTime = Math.max(1, Math.ceil(wordCount / 180));

  // Dynamic Mood Coherence Feedback
  const getEmotionalAdvice = () => {
    const textLower = content.toLowerCase();
    const heavyKeywords = ['sad', 'anxious', 'exhausted', 'tired', 'mad', 'stressed', 'overwhelmed', 'hurt', 'worry'];
    const hasHeavyWord = heavyKeywords.some(w => textLower.includes(w));

    if (moodId === 'radiant' || moodId === 'calm' || moodId === 'content') {
      if (hasHeavyWord) {
        return {
          type: 'warning',
          text: 'Emotional Integration: Writing about struggles on brighter days is a healthy way to integrate your experiences. It is okay to carry contrasting feelings.'
        };
      }
      return {
        type: 'success',
        text: 'Mindfulness Tip: Savoring this bright moment! Let your words capture the details of what made today peaceful to build emotional memory reservoirs.'
      };
    } else if (moodId === 'down' || moodId === 'exhausted' || moodId === 'anxious') {
      return {
        type: 'info',
        text: 'Self-Compassion Alert: It is completely okay to feel heavy or low. Give yourself permission to write without judgment or edit. Rest is productive.'
      };
    }
    return null;
  };

  const advice = getEmotionalAdvice();

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Mindful Sanctuary Quote Banner (Below Navbar, Above Daily Prompt) */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(45, 212, 191, 0.08) 0%, rgba(129, 140, 248, 0.08) 100%)',
        borderLeft: '4px solid var(--accent-secondary)',
        padding: '0.85rem 1.2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.8rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
          <span style={{ fontSize: '1.4rem' }}>🌿</span>
          <h1 style={{
            fontSize: '1.3rem',
            fontWeight: '800',
            letterSpacing: '-0.01em',
            color: 'var(--text-main)',
            lineHeight: '1.3',
            margin: 0
          }}>
            {SANCTUARY_HEADINGS[quoteIndex]}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setQuoteIndex((prev) => (prev + 1) % SANCTUARY_HEADINGS.length)}
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--card-border)',
            borderRadius: 'var(--radius-full)',
            padding: '0.35rem 0.75rem',
            color: 'var(--text-muted)',
            fontSize: '0.78rem',
            fontWeight: '600',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.35rem',
            transition: 'all 0.2s ease'
          }}
          title="Switch reflection quote"
        >
          <RefreshCw size={12} />
          <span>Next Reflection</span>
        </button>
      </div>

      {/* Mindfulness Daily Prompt Banner */}
      <div className="glass-card" style={{
        background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.12) 0%, rgba(129, 140, 248, 0.15) 100%)',
        border: '1px solid rgba(192, 132, 252, 0.25)',
        position: 'relative'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justify: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem', flex: 1 }}>
            <div style={{
              background: 'rgba(192, 132, 252, 0.2)',
              padding: '0.6rem',
              borderRadius: 'var(--radius-md)',
              color: '#c084fc'
            }}>
              <Sparkles size={22} />
            </div>
            <div>
              <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', fontWeight: '700', color: '#c084fc', letterSpacing: '0.05em' }}>
                Daily Mindfulness Prompt
              </div>
              <div style={{ fontSize: '1.1rem', fontWeight: '600', color: 'var(--text-main)', marginTop: '0.2rem' }}>
                "{DAILY_PROMPTS[promptIndex]}"
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleNextPrompt}
              title="Get another prompt"
              style={{ fontSize: '0.85rem' }}
            >
              <RefreshCw size={15} />
              <span>Shuffle</span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleApplyPrompt}
              style={{ fontSize: '0.85rem' }}
            >
              <span>Use Prompt</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Journal Studio Container */}
      <form onSubmit={handleSave} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        
        {/* Left Side: Editor Area */}
        <div className="glass-card" style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Top Panel: Category & Mood Slider row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--card-border)', paddingBottom: '1rem' }}>
            
            {/* Category Tabs */}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  style={{
                    padding: '0.45rem 1rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.82rem',
                    fontWeight: '600',
                    background: category === cat ? 'var(--accent-gradient)' : 'rgba(255, 255, 255, 0.04)',
                    border: `1px solid ${category === cat ? 'transparent' : 'var(--card-border)'}`,
                    color: category === cat ? '#ffffff' : 'var(--text-muted)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Read Time Info */}
            <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)', fontWeight: '600' }}>
              ⏰ {readTime} min read
            </div>
          </div>

          {/* Interactive Mood Selector Row */}
          <div>
            <label style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.6rem' }}>
              How does this entry feel? (Select Associated Mood)
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.5rem' }}>
              {MOOD_TYPES.map(m => {
                const isSel = moodId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMoodId(m.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.6rem 0.8rem',
                      borderRadius: 'var(--radius-md)',
                      background: isSel ? m.bg : 'rgba(255, 255, 255, 0.03)',
                      border: `1px solid ${isSel ? m.color : 'var(--card-border)'}`,
                      color: isSel ? m.text : 'var(--text-main)',
                      fontWeight: '700',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <span style={{ fontSize: '1.2rem' }}>{m.emoji}</span>
                    <span>{m.label.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Title Input */}
          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your reflection a mindful title..."
              className="form-input"
              style={{
                fontSize: '1.35rem',
                fontWeight: '800',
                background: 'transparent',
                border: 'none',
                borderBottom: '2px solid var(--card-border)',
                borderRadius: '0',
                padding: '0.5rem 0',
                color: 'var(--text-main)'
              }}
            />
          </div>

          {/* Text Editor Formatting Toolbar & Textarea */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            
            {/* Formatting Helper Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(0, 0, 0, 0.15)',
              padding: '0.35rem 0.6rem',
              borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
              border: '1px solid var(--card-border)',
              borderBottom: 'none',
              flexWrap: 'wrap'
            }}>
              <button type="button" onClick={() => insertFormat('bold')} className="btn btn-secondary" style={{ padding: '0.3rem 0.5rem', height: 'auto' }} title="Bold Text"><Bold size={14} /></button>
              <button type="button" onClick={() => insertFormat('italic')} className="btn btn-secondary" style={{ padding: '0.3rem 0.5rem', height: 'auto' }} title="Italic Text"><Italic size={14} /></button>
              <button type="button" onClick={() => insertFormat('quote')} className="btn btn-secondary" style={{ padding: '0.3rem 0.5rem', height: 'auto' }} title="Quote Block"><Quote size={14} /></button>
              <button type="button" onClick={() => insertFormat('list')} className="btn btn-secondary" style={{ padding: '0.3rem 0.5rem', height: 'auto' }} title="Bullet List"><List size={14} /></button>
              <div style={{ width: '1px', height: '16px', background: 'var(--card-border)', margin: '0 0.2rem' }} />
              <button type="button" onClick={() => insertFormat('breathe')} className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', height: 'auto', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }} title="Insert Breathing Anchor">
                <Wind size={13} color="var(--accent-secondary)" />
                <span>Insert Breathing Pause</span>
              </button>
            </div>

            {/* Main Textarea */}
            <textarea
              id="journal-textarea"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Start reflecting here... Focus on your breath. Type whatever comes to mind."
              className="form-textarea"
              style={{
                minHeight: '260px',
                fontSize: '1rem',
                lineHeight: '1.75',
                borderRadius: '0 0 var(--radius-md) var(--radius-md)',
                marginTop: '0'
              }}
            />

            {/* Word & Char Live Stats footer */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', fontSize: '0.78rem', color: 'var(--text-subtle)', fontWeight: '600', padding: '0.2rem 0.5rem' }}>
              <span>{wordCount} words</span>
              <span>{charCount} characters</span>
            </div>
          </div>

          {/* Emotional Coherence Feedback Tip */}
          {advice && (
            <div style={{
              background: advice.type === 'warning' ? 'rgba(245, 158, 11, 0.12)' : advice.type === 'success' ? 'rgba(52, 211, 153, 0.12)' : 'rgba(129, 140, 248, 0.12)',
              border: `1px solid ${advice.type === 'warning' ? 'rgba(245, 158, 11, 0.3)' : advice.type === 'success' ? 'rgba(52, 211, 153, 0.3)' : 'rgba(129, 140, 248, 0.3)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1.1rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.6rem'
            }}>
              <Info size={16} style={{ marginTop: '2px', color: advice.type === 'warning' ? '#f59e0b' : advice.type === 'success' ? '#34d399' : '#818cf8', flexShrink: 0 }} />
              <span style={{ fontSize: '0.84rem', color: 'var(--text-main)', lineHeight: '1.5' }}>
                {advice.text}
              </span>
            </div>
          )}

          {/* Gratitude spotlight */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px dashed var(--card-border)',
            borderRadius: 'var(--radius-md)',
            padding: '1rem'
          }}>
            <label style={{ fontSize: '0.88rem', fontWeight: '700', color: 'var(--accent-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.4rem' }}>
              <Heart size={16} fill="var(--accent-secondary)" />
              <span>Gratitude Spotlight (What are you thankful for right now?)</span>
            </label>
            <input
              type="text"
              value={gratitude}
              onChange={(e) => setGratitude(e.target.value)}
              placeholder="e.g. Catching a beautiful sunset, a kind message from a friend..."
              className="form-input"
              style={{ background: 'transparent' }}
            />
          </div>

          {/* Interactive Tag System & Audio recorder */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            
            {/* Custom Tag Module */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)' }}>
                Add Custom Tags
              </label>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  placeholder="e.g. workout, family"
                  className="form-input"
                  style={{ padding: '0.45rem 0.85rem', fontSize: '0.85rem' }}
                />
                <button type="button" onClick={addTag} className="btn btn-secondary" style={{ padding: '0.5rem 0.85rem' }}>
                  <Plus size={16} />
                </button>
              </div>

              {/* Tag Pills Display */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.2rem' }}>
                {customTags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.2rem 0.55rem',
                      borderRadius: 'var(--radius-full)',
                      background: 'rgba(129, 140, 248, 0.15)',
                      border: '1px solid rgba(129, 140, 248, 0.25)',
                      color: 'var(--accent-primary)',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem'
                    }}
                  >
                    <span>#{tag}</span>
                    <button type="button" onClick={() => removeTag(tag)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-subtle)', display: 'flex', padding: 0 }}><X size={10} /></button>
                  </span>
                ))}
              </div>
            </div>

            {/* Voice Note Module */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: isRecording ? 'rgba(244, 63, 94, 0.12)' : 'rgba(0, 0, 0, 0.15)',
              border: `1px solid ${isRecording ? 'rgba(244, 63, 94, 0.4)' : 'var(--card-border)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '0.6rem 1rem',
              alignSelf: 'center',
              height: 'fit-content'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={toggleRecording}
                  className={`btn ${isRecording ? 'btn-danger' : 'btn-secondary'}`}
                  style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0 }}
                >
                  {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                </button>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: '700', color: isRecording ? '#f43f5e' : 'var(--text-main)' }}>
                    {isRecording ? `Recording... (0:0${recordingTime})` : hasRecordedVoice ? 'Audio Attached ✓' : 'Voice Memo'}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>
                    {isRecording ? 'Click to save text' : 'Record voice note'}
                  </div>
                </div>
              </div>

              {/* Sound Wave Animation Visualizer */}
              {isRecording && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: '18px' }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <div
                      key={i}
                      style={{
                        width: '3px',
                        height: '100%',
                        background: '#f43f5e',
                        borderRadius: '2px',
                        animation: 'waveBar 0.6s infinite ease-in-out',
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--card-border)', flexWrap: 'wrap', gap: '1rem' }}>
            <button
              type="button"
              onClick={() => setIsFavorite(!isFavorite)}
              style={{
                background: 'none',
                border: 'none',
                color: isFavorite ? '#f43f5e' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
                fontWeight: '700',
                fontSize: '0.88rem'
              }}
            >
              <Heart size={18} fill={isFavorite ? '#f43f5e' : 'none'} />
              <span>{isFavorite ? 'Saved as Favorite' : 'Save to Favorites'}</span>
            </button>

            <button type="submit" className="btn btn-primary" style={{ padding: '0.85rem 2.5rem' }}>
              <Save size={18} />
              <span>Save Journal Entry</span>
            </button>
          </div>

        </div>

      </form>
    </div>
  );
}
