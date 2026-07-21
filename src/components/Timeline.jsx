import React, { useState } from 'react';
import { MOOD_TYPES } from '../data/mockData';
import { 
  Search, 
  Filter, 
  Heart, 
  Trash2, 
  Download, 
  Calendar, 
  Tag, 
  Mic, 
  X, 
  Eye, 
  Sparkles,
  BookOpen
} from 'lucide-react';

export default function Timeline({ entries, onDeleteEntry, onToggleFavorite }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMoodFilter, setSelectedMoodFilter] = useState('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [activeModalEntry, setActiveModalEntry] = useState(null);

  // Filter entries
  const filteredEntries = entries.filter(e => {
    const matchesSearch = 
      (e.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.content || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.gratitude || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMood = selectedMoodFilter === 'all' || e.moodId === selectedMoodFilter;
    const matchesCategory = selectedCategoryFilter === 'all' || e.category === selectedCategoryFilter;
    const matchesFav = !onlyFavorites || e.isFavorite;

    return matchesSearch && matchesMood && matchesCategory && matchesFav;
  });

  // Export entries to JSON file
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(entries, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `serenity_journal_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      
      {/* Search & Filter Header Bar */}
      <div className="glass-card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          
          {/* Search Box */}
          <div style={{ position: 'relative', flex: '1 1 250px' }}>
            <Search size={18} color="var(--text-subtle)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search entries by keyword, gratitude, or mood..."
              className="form-input"
              style={{ paddingLeft: '2.4rem' }}
            />
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            
            {/* Mood Select Filter */}
            <select
              value={selectedMoodFilter}
              onChange={(e) => setSelectedMoodFilter(e.target.value)}
              className="form-select"
              style={{ width: 'auto', fontSize: '0.85rem' }}
            >
              <option value="all">All Moods</option>
              {MOOD_TYPES.map(m => (
                <option key={m.id} value={m.id}>{m.emoji} {m.label}</option>
              ))}
            </select>

            {/* Category Select Filter */}
            <select
              value={selectedCategoryFilter}
              onChange={(e) => setSelectedCategoryFilter(e.target.value)}
              className="form-select"
              style={{ width: 'auto', fontSize: '0.85rem' }}
            >
              <option value="all">All Categories</option>
              <option value="Daily Reflection">Daily Reflection</option>
              <option value="Gratitude Journal">Gratitude Journal</option>
              <option value="Thought Dump">Thought Dump</option>
              <option value="Small Wins">Small Wins</option>
              <option value="Mood Log">Mood Log</option>
            </select>

            {/* Favorites Toggle */}
            <button
              onClick={() => setOnlyFavorites(!onlyFavorites)}
              className={`pill ${onlyFavorites ? 'pill-selected' : 'pill-selectable'}`}
              style={{ padding: '0.55rem 0.9rem' }}
            >
              <Heart size={15} fill={onlyFavorites ? '#f43f5e' : 'none'} color={onlyFavorites ? '#f43f5e' : 'currentColor'} />
              <span>Favorites</span>
            </button>

            {/* Export JSON Button */}
            <button
              onClick={handleExportJSON}
              className="btn btn-secondary"
              style={{ padding: '0.55rem 0.9rem', fontSize: '0.85rem' }}
              title="Backup entries as JSON"
            >
              <Download size={15} />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Entries List Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredEntries.length > 0 ? (
          filteredEntries.map(entry => {
            const moodObj = MOOD_TYPES.find(m => m.id === entry.moodId) || MOOD_TYPES[3];
            const dateStr = new Date(entry.date).toLocaleDateString([], {
              weekday: 'short',
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            });

            return (
              <div 
                key={entry.id} 
                className="glass-card glass-card-hover"
                style={{ position: 'relative', borderLeft: `5px solid ${moodObj.color}` }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '0.6rem' }}>
                  
                  {/* Title & Metadata */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '1.4rem' }}>{moodObj.emoji}</span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-main)' }}>
                        {entry.title}
                      </h3>
                      <span style={{
                        fontSize: '0.75rem',
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(255, 255, 255, 0.06)',
                        color: 'var(--text-subtle)',
                        fontWeight: '600'
                      }}>
                        {entry.category || 'General'}
                      </span>
                      {entry.hasVoiceNote && (
                        <span style={{ fontSize: '0.75rem', padding: '0.15rem 0.5rem', borderRadius: '12px', background: 'rgba(244, 63, 94, 0.15)', color: '#f43f5e', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          <Mic size={12} /> Voice Note
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Calendar size={13} /> {dateStr}
                    </div>
                  </div>

                  {/* Quick Action Icons */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      onClick={() => onToggleFavorite(entry.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: entry.isFavorite ? '#f43f5e' : 'var(--text-subtle)', padding: '4px' }}
                      title="Favorite"
                    >
                      <Heart size={18} fill={entry.isFavorite ? '#f43f5e' : 'none'} />
                    </button>
                    <button
                      onClick={() => setActiveModalEntry(entry)}
                      className="btn btn-secondary btn-icon"
                      style={{ width: '32px', height: '32px' }}
                      title="View full entry"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={() => onDeleteEntry(entry.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(244, 63, 94, 0.7)', padding: '4px' }}
                      title="Delete Entry"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Content Snippet */}
                <p style={{
                  fontSize: '0.94rem',
                  color: 'var(--text-muted)',
                  lineHeight: '1.6',
                  whiteSpace: 'pre-line',
                  display: '-webkit-box',
                  WebkitLineClamp: 3,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {entry.content}
                </p>

                {/* Gratitude Badge */}
                {entry.gratitude && (
                  <div style={{
                    marginTop: '0.8rem',
                    padding: '0.5rem 0.8rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(52, 211, 153, 0.1)',
                    border: '1px solid rgba(52, 211, 153, 0.2)',
                    fontSize: '0.82rem',
                    color: '#34d399',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}>
                    <Sparkles size={14} />
                    <span><strong>Gratitude:</strong> {entry.gratitude}</span>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="glass-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <BookOpen size={36} color="var(--text-subtle)" style={{ marginBottom: '0.6rem' }} />
            <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.3rem' }}>No Journal Entries Found</h4>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
              Try clearing your search query or filters, or write a new entry in the Journal Studio.
            </p>
          </div>
        )}
      </div>

      {/* Entry Detail Modal */}
      {activeModalEntry && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.75)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          padding: '1.5rem'
        }}>
          <div className="glass-card anim-fadeIn" style={{ maxWidth: '650px', width: '100%', maxHeight: '85vh', overflowY: 'auto', position: 'relative' }}>
            
            <button
              onClick={() => setActiveModalEntry(null)}
              style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={22} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>
                {(MOOD_TYPES.find(m => m.id === activeModalEntry.moodId) || MOOD_TYPES[3]).emoji}
              </span>
              <div>
                <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>{activeModalEntry.title}</h2>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>
                  {new Date(activeModalEntry.date).toLocaleString()}
                </div>
              </div>
            </div>

            <div style={{ fontSize: '1rem', lineHeight: '1.8', color: 'var(--text-main)', margin: '1.5rem 0', whiteSpace: 'pre-wrap' }}>
              {activeModalEntry.content}
            </div>

            {activeModalEntry.gratitude && (
              <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(52, 211, 153, 0.12)', border: '1px solid rgba(52, 211, 153, 0.3)', marginBottom: '1rem' }}>
                <strong style={{ color: '#34d399' }}>Gratitude Spotlight:</strong>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: '0.2rem' }}>{activeModalEntry.gratitude}</p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-secondary" onClick={() => setActiveModalEntry(null)}>
                Close Entry
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
