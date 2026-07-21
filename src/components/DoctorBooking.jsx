import React, { useState } from 'react';
import { 
  Sparkles, 
  Calendar, 
  Clock, 
  Star, 
  ShieldCheck, 
  CheckCircle2, 
  CreditCard, 
  ArrowRight, 
  Briefcase, 
  Award,
  Lock,
  ThumbsUp,
  X,
  Stethoscope
} from 'lucide-react';
import confetti from 'canvas-confetti';

const DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Kiara Sen',
    title: 'PhD, Clinical Psychology',
    specialties: ['Anxiety & stress', 'Work Burnout', 'Intrusive Thoughts'],
    rating: 4.9,
    reviews: 142,
    experience: '12 Years',
    avatar: '👩‍⚕️',
    price: '$90 / session',
    bio: 'Dedicated therapist specializing in evidence-based Cognitive Behavioral Therapy (CBT) and emotional resilience coaching.'
  },
  {
    id: 'doc-2',
    name: 'Dr. David Vance',
    title: 'MD, Cognitive Behavioral Therapy',
    specialties: ['Insomnia & Sleep Cycles', 'Habit Reform', 'OCD & ADHD Support'],
    rating: 4.8,
    reviews: 208,
    experience: '15 Years',
    avatar: '👨‍⚕️',
    price: '$110 / session',
    bio: 'Neuropsychologist focusing on building positive lifestyle patterns, restful sleep habits, and stress management guides.'
  },
  {
    id: 'doc-3',
    name: 'Dr. Maya Lin',
    title: 'LCSW, Somatic Mindfulness',
    specialties: ['Grief & Trauma Recovery', 'Meditation Healing', 'Relationship Therapy'],
    rating: 4.95,
    reviews: 96,
    experience: '8 Years',
    avatar: '👩‍⚕️',
    price: '$85 / session',
    bio: 'Somatic healer and counselor focusing on mind-body connectivity, holistic meditation techniques, and trauma recovery.'
  }
];

export default function DoctorBooking({ currentUser, onOpenAuth, onUpgradeUser, onBookSession, bookedSessions = [] }) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  if (!currentUser) {
    return (
      <div className="glass-card anim-fadeIn" style={{ textAlign: 'center', padding: '3rem 1.5rem', maxWidth: '500px', margin: '2rem auto' }}>
        <Lock size={42} color="var(--accent-primary)" style={{ marginBottom: '1rem' }} />
        <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '0.4rem' }}>Unlock Therapy Consultations</h3>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
          Browse available calendar schedules and book 1-on-1 private video calls with accredited mental health specialists. Sign in or create a Serenity account to get started.
        </p>
        <button className="btn btn-primary" onClick={onOpenAuth} style={{ padding: '0.8rem 2rem' }}>
          Sign In / Create Account
        </button>
      </div>
    );
  }
  
  // Checkout Modal State
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [isUpgrading, setIsUpgrading] = useState(false);

  const timeSlots = ['09:00 AM', '11:00 AM', '02:00 PM', '04:30 PM', '06:00 PM'];

  const handleBooking = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert('Please log in or sign up first to book a therapy session.');
      return;
    }

    if (!currentUser.isPremium) {
      // Prompt upgrade flow
      setShowUpgradeModal(true);
      return;
    }

    if (!selectedDoc || !selectedDate || !selectedTime) {
      alert('Please select a therapist, date, and time slot.');
      return;
    }

    const session = {
      id: 'session-' + Date.now(),
      doctor: selectedDoc,
      date: selectedDate,
      time: selectedTime,
      userId: currentUser.id
    };

    onBookSession(session);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err) {}

    setBookingSuccess(true);
    setSelectedDoc(null);
    setSelectedDate('');
    setSelectedTime('');
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  const handleUpgradeSubmit = (e) => {
    e.preventDefault();
    setIsUpgrading(true);

    setTimeout(() => {
      onUpgradeUser();
      setIsUpgrading(false);
      setShowUpgradeModal(false);
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          colors: ['#818cf8', '#c084fc', '#34d399']
        });
      } catch (err) {}
    }, 1500);
  };

  return (
    <div className="anim-fadeIn" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Premium Upgrade Banner */}
      {!currentUser?.isPremium && (
        <div className="glass-card" style={{
          background: 'linear-gradient(135deg, rgba(129, 140, 248, 0.15) 0%, rgba(192, 132, 252, 0.18) 100%)',
          border: '1px solid rgba(192, 132, 252, 0.35)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.25rem'
        }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.2rem 0.75rem', borderRadius: '12px', background: 'rgba(192, 132, 252, 0.25)', color: '#c084fc', fontSize: '0.78rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              <Sparkles size={13} fill="#c084fc" /> Serenity Plus Premium
            </div>
            <h2 style={{ fontSize: '1.45rem', fontWeight: '800', marginTop: '0.4rem', marginBottom: '0.2rem' }}>
              Unlock Unlimited Guided Therapy & Insights
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: '650px' }}>
              Upgrade to Premium today to get 3 free monthly video sessions with accredited counselors, advanced triggers tracking, and unlimited audio journal backup.
            </p>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowUpgradeModal(true)}
            style={{ padding: '0.8rem 1.6rem', background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 100%)', boxShadow: '0 4px 15px rgba(192, 132, 252, 0.4)' }}
          >
            <CreditCard size={18} />
            <span>Upgrade for $9.99/mo</span>
          </button>
        </div>
      )}

      {/* Confirmation Alerts */}
      {bookingSuccess && (
        <div className="glass-card" style={{
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          color: '#10b981',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontWeight: '700'
        }}>
          <CheckCircle2 size={22} />
          <div>
            <div>Therapy Session Booked Successfully!</div>
            <div style={{ fontSize: '0.82rem', fontWeight: '500', color: 'var(--text-muted)' }}>
              Check your timeline/email for the secure calendar invite link.
            </div>
          </div>
        </div>
      )}

      {/* Doctor Listings Grid */}
      <div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Stethoscope size={22} color="var(--accent-primary)" />
          <span>Consult with Accredited Therapists & Counselors</span>
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {DOCTORS.map(doc => (
            <div 
              key={doc.id}
              className="glass-card glass-card-hover"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: selectedDoc?.id === doc.id ? '2px solid var(--accent-primary)' : '1px solid var(--card-border)'
              }}
            >
              <div>
                {/* Header */}
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.8rem' }}>
                  <div style={{ fontSize: '2.5rem', background: 'rgba(255, 255, 255, 0.05)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyCenter: 'center' }}>
                    {doc.avatar}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-main)' }}>{doc.name}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', fontWeight: '600' }}>{doc.title}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: '0.2rem' }}>
                      <Star size={14} fill="#f59e0b" color="#f59e0b" />
                      <span style={{ fontSize: '0.82rem', fontWeight: '700', color: '#f59e0b' }}>{doc.rating}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>({doc.reviews} reviews)</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '0.8rem' }}>
                  {doc.bio}
                </p>

                {/* Specialties */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                  {doc.specialties.map((spec, i) => (
                    <span 
                      key={i} 
                      style={{
                        fontSize: '0.72rem',
                        padding: '0.2rem 0.55rem',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(129, 140, 248, 0.1)',
                        border: '1px solid rgba(129, 140, 248, 0.2)',
                        color: 'var(--accent-primary)',
                        fontWeight: '600'
                      }}
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Doctor Stats & Booking Button */}
              <div style={{ borderTop: '1px dashed var(--card-border)', paddingTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-subtle)', textTransform: 'uppercase', fontWeight: '700' }}>Rate</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-main)' }}>
                    {currentUser?.isPremium ? 'Free with Premium' : doc.price}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSelectedDoc(doc)}
                  style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}
                >
                  Book Session
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Booking Form Widget */}
      {selectedDoc && (
        <form onSubmit={handleBooking} className="glass-card" style={{ maxWidth: '600px', border: '1px solid var(--accent-primary)', alignSelf: 'flex-start', width: '100%' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span>Book with {selectedDoc.name}</span>
            <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--text-muted)' }}>({currentUser?.isPremium ? 'Premium Included' : 'Upgrade Required'})</span>
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                Select Consult Date
              </label>
              <input
                type="date"
                required
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="form-input"
              />
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '0.4rem' }}>
                Select Time Slot
              </label>
              <select
                required
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="form-select"
              >
                <option value="">Choose slot</option>
                {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setSelectedDoc(null)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {currentUser?.isPremium ? 'Confirm Free Booking ✓' : 'Upgrade & Book Session'}
            </button>
          </div>
        </form>
      )}

      {/* Booked Sessions List */}
      {bookedSessions.length > 0 && (
        <div className="glass-card">
          <h3 style={{ fontSize: '1.05rem', fontWeight: '700', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Calendar size={18} color="var(--accent-secondary)" />
            <span>Your Scheduled Therapy Consultations</span>
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {bookedSessions.map(sess => (
              <div 
                key={sess.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--card-border)',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                    Consultation with {sess.doctor.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                    Specialty: {sess.doctor.specialties.join(', ')}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <Calendar size={14} /> {sess.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    <Clock size={14} /> {sess.time}
                  </div>
                  <span style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem', borderRadius: '12px', background: 'rgba(52, 211, 153, 0.15)', color: '#34d399', fontWeight: '700' }}>
                    Confirmed
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Premium Upgrade Billing Checkout Modal */}
      {showUpgradeModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(16px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3000,
          padding: '1.5rem'
        }}>
          <div className="glass-card anim-fadeIn" style={{
            maxWidth: '420px',
            width: '100%',
            position: 'relative',
            border: '1px solid rgba(192, 132, 252, 0.4)'
          }}>
            <button
              onClick={() => setShowUpgradeModal(false)}
              style={{ position: 'absolute', right: '1.25rem', top: '1.25rem', background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>

            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.8rem auto',
                boxShadow: '0 6px 20px rgba(192, 132, 252, 0.4)'
              }}>
                <Sparkles size={26} color="#ffffff" fill="#ffffff" />
              </div>
              <h2 style={{ fontSize: '1.4rem', fontWeight: '800' }}>Upgrade to Serenity Plus</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                $9.99/month. Cancel anytime with a 1-click refund.
              </p>
            </div>

            {/* Credit Card Form */}
            <form onSubmit={handleUpgradeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                  Cardholder Name
                </label>
                <input
                  type="text"
                  required
                  placeholder={currentUser?.name || "e.g. Alex Morgan"}
                  className="form-input"
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                  Credit Card Number
                </label>
                <div style={{ position: 'relative' }}>
                  <CreditCard size={18} color="var(--text-subtle)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    required
                    maxLength="19"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                    placeholder="4111 2222 3333 4444"
                    className="form-input"
                    style={{ paddingLeft: '2.5rem' }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                    Expiration Date
                  </label>
                  <input
                    type="text"
                    required
                    maxLength="5"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    className="form-input"
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.82rem', fontWeight: '700', color: 'var(--text-muted)', display: 'block', marginBottom: '0.3rem' }}>
                    CVV Security Code
                  </label>
                  <input
                    type="password"
                    required
                    maxLength="3"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="•••"
                    className="form-input"
                  />
                </div>
              </div>

              <div style={{
                background: 'rgba(52, 211, 153, 0.1)',
                border: '1px solid rgba(52, 211, 153, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '0.8rem',
                fontSize: '0.8rem',
                color: '#34d399',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <ShieldCheck size={18} />
                <span>Encrypted 256-bit safe billing checkout</span>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isUpgrading}
                style={{ padding: '0.85rem', marginTop: '0.5rem', background: 'linear-gradient(135deg, #c084fc 0%, #818cf8 100%)' }}
              >
                <span>{isUpgrading ? 'Authorizing Checkout...' : 'Confirm Upgrade - $9.99'}</span>
                {!isUpgrading && <ArrowRight size={18} />}
              </button>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
