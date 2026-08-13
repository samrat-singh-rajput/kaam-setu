import React from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  Clock, 
  Phone, 
  MessageSquare, 
  ShieldCheck, 
  Navigation, 
  FileText, 
  Share2, 
  ArrowRight,
  Sparkles,
  Zap,
  Home
} from 'lucide-react';

export default function BookingConfirmedView({ setCurrentView, bookingDetails, selectedWorker }) {
  const details = bookingDetails || {
    bookingId: 'KS-892401',
    worker: selectedWorker || {
      name: 'Ramesh Kumar',
      role: 'Master Electrician',
      rating: 4.9,
      phone: '+91 98765 43210',
      image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80'
    },
    issue: 'Switchboard & Socket Repair',
    address: 'Flat 402, Sunshine Apartments, Sector 62, Noida',
    totalAmount: 168,
    paymentMode: 'Instant UPI',
    otp: 4892,
    eta: '14 mins'
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '3rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '750px', margin: '0 auto' }}>
        
        {/* Confirmed Banner Card */}
        <div style={{
          background: 'linear-gradient(135deg, #0B4F9C, #1E40AF)',
          color: '#ffffff',
          borderRadius: '24px',
          padding: '2.5rem 2rem',
          textAlign: 'center',
          boxShadow: 'var(--shadow-xl)',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: '2rem'
        }}>
          
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'rgba(16, 185, 129, 0.2)',
            border: '3px solid #10B981',
            color: '#10B981',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            margin: '0 auto 1.2rem auto'
          }} className="pulse-green">
            <CheckCircle2 size={44} />
          </div>

          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: '0.8rem' }}>
            BOOKING CONFIRMED • ID #{details.bookingId}
          </span>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem', color: '#ffffff' }}>
            {details.worker.name} is Dispatched & On His Way!
          </h1>
          <p style={{ color: '#BFDBFE', fontSize: '1.05rem', maxWidth: '550px', margin: '0 auto' }}>
            Estimated arrival time at your doorstep: <strong style={{ color: '#FF6B00' }}>{details.eta}</strong>.
          </p>

          {/* Safety OTP Box */}
          <div style={{
            background: '#ffffff',
            color: '#0F172A',
            borderRadius: '16px',
            padding: '1rem 1.5rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1rem',
            marginTop: '1.8rem',
            boxShadow: 'var(--shadow-md)'
          }}>
            <div style={{ textAlign: 'left' }}>
              <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase', display: 'block' }}>
                JOB START SAFETY OTP
              </span>
              <span style={{ fontSize: '0.82rem', color: '#0B4F9C' }}>Share this code only with {details.worker.name.split(' ')[0]}</span>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 900, color: '#FF6B00', letterSpacing: '0.2em', fontFamily: 'monospace' }}>
              {details.otp}
            </div>
          </div>

        </div>

        {/* Worker Dispatch Details Card */}
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '1.5rem',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)',
          marginBottom: '1.5rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid #F1F5F9', paddingBottom: '1.2rem', marginBottom: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={details.worker.image} alt={details.worker.name} style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover' }} />
              <div>
                <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>{details.worker.name}</h3>
                <div style={{ fontSize: '0.85rem', color: '#0B4F9C', fontWeight: 600 }}>{details.worker.role}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#10B981', fontWeight: 700, marginTop: '2px' }}>
                  <ShieldCheck size={14} /> Aadhaar & Police Verified
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button 
                onClick={() => alert(`Calling ${details.worker.name} at ${details.worker.phone}`)}
                className="btn btn-accent btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Phone size={16} />
                <span>Call Worker</span>
              </button>

              <button 
                onClick={() => alert(`Opening chat with ${details.worker.name}`)}
                className="btn btn-secondary btn-sm"
              >
                <MessageSquare size={16} />
              </button>
            </div>
          </div>

          {/* Job Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem', fontSize: '0.88rem' }}>
            <div>
              <span style={{ color: '#64748B', display: 'block', fontSize: '0.78rem' }}>SERVICE REQUIRED</span>
              <strong style={{ color: '#0F172A' }}>{details.issue}</strong>
            </div>

            <div>
              <span style={{ color: '#64748B', display: 'block', fontSize: '0.78rem' }}>SERVICE ADDRESS</span>
              <strong style={{ color: '#0F172A' }}>{details.address}</strong>
            </div>

            <div>
              <span style={{ color: '#64748B', display: 'block', fontSize: '0.78rem' }}>TOTAL PAYABLE</span>
              <strong style={{ color: '#FF6B00', fontSize: '1.1rem' }}>₹{details.totalAmount} ({details.paymentMode})</strong>
            </div>
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setCurrentView('user-dashboard')}
            className="btn btn-primary btn-lg"
            style={{ flex: 1 }}
          >
            <span>Track Booking on Dashboard</span>
            <ArrowRight size={18} />
          </button>

          <button 
            onClick={() => setCurrentView('landing')}
            className="btn btn-secondary btn-lg"
          >
            <Home size={18} />
            <span>Return to Home</span>
          </button>
        </div>

      </div>
    </div>
  );
}
