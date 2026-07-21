import React from 'react';
import { MOOD_TYPES } from '../data/mockData';
import { BarChart3, TrendingUp, Award, Zap, Moon, ShieldAlert, Heart, Calendar, Sparkles, Lock } from 'lucide-react';

export default function Insights({ entries, streakCount, currentUser }) {
  // Sort entries chronologically for chart
  const sortedEntries = [...entries].sort((a, b) => new Date(a.date) - new Date(b.date));
  const recentEntries = sortedEntries.slice(-10); // Last 10 entries for line chart

  // Calculate Average Mood Score
  const avgMoodScore = entries.length > 0
    ? (entries.reduce((acc, curr) => acc + (curr.moodScore || 4), 0) / entries.length).toFixed(1)
    : 4.0;

  // Calculate Average Sleep
  const avgSleep = entries.length > 0
    ? (entries.reduce((acc, curr) => acc + (curr.sleepHours || 7), 0) / entries.length).toFixed(1)
    : 7.2;

  // Calculate Emotion Frequencies
  const emotionCounts = {};
  entries.forEach(e => {
    (e.emotions || []).forEach(emo => {
      emotionCounts[emo] = (emotionCounts[emo] || 0) + 1;
    });
  });

  const sortedEmotions = Object.entries(emotionCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // Top 5 emotions

  // SVG Chart Coordinates Calculation
  const width = 600;
  const height = 180;
  const padding = 30;

  const points = recentEntries.map((e, index) => {
    const x = padding + (index / Math.max(recentEntries.length - 1, 1)) * (width - padding * 2);
    // Y maps score 1-7 to height
    const y = height - padding - ((e.moodScore || 4) - 1) * ((height - padding * 2) / 6);
    return { x, y, score: e.moodScore, date: new Date(e.date).toLocaleDateString([], { month: 'short', day: 'numeric' }) };
  });

  const pathD = points.length > 0
    ? points.reduce((acc, p, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`, '')
    : '';

  const areaD = points.length > 0
    ? `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`
    : '';

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Metrics Summary Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        
        {/* Average Mood Card */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Average Mood Score</span>
            <TrendingUp size={18} color="var(--accent-primary)" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-primary)' }}>
            {avgMoodScore} <span style={{ fontSize: '1rem', color: 'var(--text-subtle)' }}>/ 7</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
            Based on {entries.length} recorded check-ins
          </div>
        </div>

        {/* Streak Card */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Current Streak</span>
            <Award size={18} color="#f59e0b" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#f59e0b' }}>
            {streakCount} <span style={{ fontSize: '1rem', color: 'var(--text-subtle)' }}>Days</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
            Keep logging daily to build habit resilience
          </div>
        </div>

        {/* Average Rest Card */}
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>Average Night Rest</span>
            <Moon size={18} color="#818cf8" />
          </div>
          <div style={{ fontSize: '2rem', fontWeight: '800', color: '#818cf8' }}>
            {avgSleep} <span style={{ fontSize: '1rem', color: 'var(--text-subtle)' }}>hrs</span>
          </div>
          <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
            Optimal rest correlates with higher serene mood
          </div>
        </div>

      </div>

      {/* SVG Mood Trend Chart */}
      <div className="glass-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>Mood Trajectory (Recent Logs)</h3>
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-subtle)' }}>Scale: 1 (Overwhelmed) to 7 (Radiant)</span>
        </div>

        {recentEntries.length > 1 ? (
          <div style={{ width: '100%', overflowX: 'auto' }}>
            <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: 'auto', minWidth: '450px' }}>
              
              {/* Gradient Definition */}
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[1, 3, 5, 7].map(score => {
                const y = height - padding - (score - 1) * ((height - padding * 2) / 6);
                return (
                  <g key={score}>
                    <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="rgba(255, 255, 255, 0.07)" strokeDasharray="4" />
                    <text x={padding - 10} y={y + 4} fill="var(--text-subtle)" fontSize="10" textAnchor="end">{score}</text>
                  </g>
                );
              })}

              {/* Area Fill */}
              <path d={areaD} fill="url(#chartGrad)" />

              {/* Smooth Path Line */}
              <path d={pathD} fill="none" stroke="var(--accent-primary)" strokeWidth="3" strokeLinecap="round" />

              {/* Data Points */}
              {points.map((p, i) => (
                <g key={i}>
                  <circle cx={p.x} cy={p.y} r="5" fill="var(--accent-primary)" stroke="#0b0f19" strokeWidth="2" />
                  <text x={p.x} y={height - 8} fill="var(--text-muted)" fontSize="10" textAnchor="middle">{p.date}</text>
                </g>
              ))}
            </svg>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Log at least 2 entries to generate your visual mood trend curve!
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
        
        {/* Top Emotions Frequency */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem' }}>
            Top Feelings Logged
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {sortedEmotions.length > 0 ? sortedEmotions.map(([emo, count]) => {
              const pct = Math.round((count / entries.length) * 100);
              return (
                <div key={emo}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: '600', marginBottom: '0.3rem' }}>
                    <span style={{ textTransform: 'capitalize' }}>{emo}</span>
                    <span style={{ color: 'var(--accent-primary)' }}>{count} times ({pct}%)</span>
                  </div>
                  <div style={{ width: '100%', height: '7px', background: 'rgba(255, 255, 255, 0.06)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent-gradient)', borderRadius: '4px' }} />
                  </div>
                </div>
              );
            }) : (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No emotions logged yet.</div>
            )}
          </div>
        </div>

        {/* Milestone Badges */}
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '1rem' }}>
            Mindfulness Milestones
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.8rem' }}>
            {[
              { name: 'First Reflection', unlocked: entries.length >= 1, desc: 'Logged first entry', icon: '🌱' },
              { name: '3-Day Consistency', unlocked: streakCount >= 3, desc: '3 consecutive days', icon: '🔥' },
              { name: 'Gratitude Practitioner', unlocked: entries.some(e => e.gratitude), desc: 'Wrote gratitude note', icon: '✨' },
              { name: 'Calm Sanctuary Master', unlocked: true, desc: 'Used breathing guide', icon: '🧘' }
            ].map(badge => (
              <div
                key={badge.name}
                style={{
                  padding: '0.85rem',
                  borderRadius: 'var(--radius-md)',
                  background: badge.unlocked ? 'rgba(129, 140, 248, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: `1px solid ${badge.unlocked ? 'rgba(129, 140, 248, 0.3)' : 'var(--card-border)'}`,
                  opacity: badge.unlocked ? 1 : 0.45
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.2rem' }}>{badge.icon}</div>
                <div style={{ fontSize: '0.85rem', fontWeight: '700' }}>{badge.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>{badge.desc}</div>
              </div>
            ))}
        </div>

      </div>

    </div>

      {/* Premium AI Insights Report */}
      <div className="glass-card" style={{
        position: 'relative',
        overflow: 'hidden',
        background: currentUser?.isPremium 
          ? 'linear-gradient(135deg, rgba(168, 85, 247, 0.12) 0%, rgba(129, 140, 248, 0.08) 100%)'
          : 'rgba(0, 0, 0, 0.12)',
        border: currentUser?.isPremium ? '1px solid rgba(192, 132, 252, 0.25)' : '1px solid var(--card-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.8rem' }}>
          <Sparkles size={18} color={currentUser?.isPremium ? '#c084fc' : 'var(--text-subtle)'} />
          <h3 style={{ fontSize: '1.05rem', fontWeight: '800' }}>Serenity AI Weekly Wellbeing Summary</h3>
          {currentUser?.isPremium && (
            <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', borderRadius: '12px', background: '#c084fc', color: '#fff', fontWeight: '800' }}>
              PRO
            </span>
          )}
        </div>

        {currentUser?.isPremium ? (
          <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.7', fontStyle: 'italic' }}>
            "You registered a peaceful and content state for 4 days this week. Our tracking indicates your overall mood rating improves by 24% on days when your sleep quality is above 7.5 hours and your hydration reaches 7+ glasses. Your anxiety level peaks during relationship-related stress; practicing grounding exercises after mid-day meetings is recommended to help regulate stress."
          </p>
        ) : (
          <div style={{ position: 'relative', minHeight: '80px', display: 'flex', alignItems: 'center' }}>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: '1.7', fontStyle: 'italic', filter: 'blur(5px)', userSelect: 'none', width: '100%' }}>
              "You registered a peaceful and content state for 4 days this week. Our tracking indicates your overall mood rating improves by 24% on days when your sleep quality is above 7.5 hours and your hydration reaches 7+ glasses."
            </p>
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.3rem',
              textAlign: 'center',
              background: 'rgba(0, 0, 0, 0.2)',
              borderRadius: 'var(--radius-md)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontWeight: '700', fontSize: '0.88rem', color: 'var(--text-main)' }}>
                <Lock size={15} color="var(--accent-primary)" /> Locked Weekly Wellbeing Report
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                Upgrade to Serenity Plus to unlock personalized habit & mood correlation summaries.
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
