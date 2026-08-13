import React, { useState } from 'react';
import { 
  Zap, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Phone, 
  ShieldCheck, 
  DollarSign, 
  Award,
  ChevronRight,
  AlertCircle,
  Bell
} from 'lucide-react';

export default function WorkerDashboardView({ setCurrentView }) {
  const [isOnline, setIsOnline] = useState(true);
  const [hasIncomingRequest, setHasIncomingRequest] = useState(true);
  const [activeJob, setActiveJob] = useState(null);
  const [enteredOtp, setEnteredOtp] = useState('');

  const handleAcceptRequest = () => {
    setHasIncomingRequest(false);
    setActiveJob({
      id: 'KS-892401',
      customer: 'Anuj Singh',
      issue: 'Switchboard Sparks & Loose Connection',
      address: 'Flat 402, Sunshine Apartments, Sector 62, Noida',
      payout: '₹299',
      otpRequired: '4892',
      phone: '+91 98765 00000',
      status: 'On The Way'
    });
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        
        {/* Worker Portal Banner with Online Toggle */}
        <div style={{
          background: isOnline ? 'linear-gradient(135deg, #059669, #047857)' : '#334155',
          color: '#ffffff',
          borderRadius: '24px',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)',
          marginBottom: '2rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
          transition: 'all 0.3s ease'
        }}>
          
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                KAAMSETU WORKER PORTAL
              </span>
              <span style={{ fontSize: '0.85rem', color: '#A7F3D0', fontWeight: 600 }}>ID: #W-9842</span>
            </div>
            <h1 style={{ fontSize: '2rem', color: '#ffffff', marginBottom: '0.2rem' }}>Ramesh Kumar (Master Electrician)</h1>
            <p style={{ color: '#D1FAE5', fontSize: '0.95rem' }}>
              {isOnline ? '🟢 You are ONLINE and receiving job dispatches nearby.' : '🔴 You are OFFLINE. Switch online to start receiving work.'}
            </p>
          </div>

          {/* Toggle Switch */}
          <div style={{ background: '#ffffff', padding: '0.8rem 1.25rem', borderRadius: '16px', color: '#0F172A', display: 'flex', alignItems: 'center', gap: '1rem', boxShadow: 'var(--shadow-md)' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: 800 }}>{isOnline ? 'ONLINE' : 'OFFLINE'}</span>
            <button 
              onClick={() => setIsOnline(!isOnline)}
              style={{
                width: '56px',
                height: '30px',
                borderRadius: '9999px',
                background: isOnline ? '#10B981' : '#CBD5E1',
                position: 'relative',
                transition: 'all 0.2s ease',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              <div style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: '#ffffff',
                position: 'absolute',
                top: '3px',
                left: isOnline ? '29px' : '3px',
                transition: 'all 0.2s ease',
                boxShadow: 'var(--shadow-sm)'
              }} />
            </button>
          </div>

        </div>

        {/* Quick Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>TODAY'S EARNINGS</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', margin: '0.2rem 0' }}>₹1,850</div>
            <button 
              onClick={() => setCurrentView('worker-earnings')}
              style={{ fontSize: '0.82rem', color: 'var(--primary-blue)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
            >
              View Earnings Detail <ChevronRight size={14} />
            </button>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>COMPLETED TODAY</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981', margin: '0.2rem 0' }}>4 Jobs</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>100% Customer Satisfaction</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>ACCEPTANCE RATE</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0B4F9C', margin: '0.2rem 0' }}>96%</div>
            <span style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>Top Tier Worker Bonus Qualified</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>RATING SCORE</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#D97706', margin: '0.2rem 0' }}>4.9 ★</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>Based on 184 reviews</span>
          </div>
        </div>

        {/* Incoming New Job Alert Card */}
        {isOnline && hasIncomingRequest && !activeJob && (
          <div style={{
            background: '#ffffff',
            borderRadius: '24px',
            padding: '2rem',
            border: '3px solid var(--accent-orange)',
            boxShadow: 'var(--shadow-xl)',
            marginBottom: '2.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Bell size={24} color="#FF6B00" className="pulse-green" />
                <h3 style={{ fontSize: '1.4rem', color: '#0F172A' }}>NEW URGENT JOB DISPATCH REQUEST</h3>
              </div>
              <span className="badge badge-orange">
                ⏱ Responding in 45s
              </span>
            </div>

            <div style={{ background: '#FFF7ED', padding: '1.25rem', borderRadius: '16px', border: '1px solid #FFEDD5', marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <strong style={{ fontSize: '1.2rem', color: '#0F172A', display: 'block' }}>Switchboard Sparks & Socket Fix</strong>
                <div style={{ fontSize: '0.9rem', color: '#64748B', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.2rem' }}>
                  <MapPin size={16} color="#FF6B00" /> Sector 62, Noida (1.2 km away • 4 min travel)
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>YOUR UPFRONT PAY</span>
                <strong style={{ fontSize: '1.8rem', color: '#059669' }}>₹299</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button 
                onClick={handleAcceptRequest}
                className="btn btn-accent btn-lg"
                style={{ flex: 2, fontSize: '1.1rem', fontWeight: 800 }}
              >
                ACCEPT JOB & DISPATCH
              </button>

              <button 
                onClick={() => setHasIncomingRequest(false)}
                className="btn btn-secondary btn-lg"
                style={{ flex: 1 }}
              >
                Decline
              </button>
            </div>
          </div>
        )}

        {/* Active Job Navigator Card */}
        {activeJob && (
          <div style={{ background: '#ffffff', borderRadius: '24px', padding: '2rem', border: '2px solid var(--primary-blue)', boxShadow: 'var(--shadow-xl)', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem' }}>
              <span className="badge badge-primary" style={{ fontSize: '0.85rem' }}>
                ⚡ ACTIVE JOB IN PROGRESS
              </span>
              <span style={{ fontSize: '0.88rem', color: '#64748B', fontWeight: 700 }}>Booking ID: #{activeJob.id}</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', marginBottom: '1.5rem' }}>
              <div style={{ gridColumn: 'span 7' }} className="col-mobile-12">
                <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '0.2rem' }}>{activeJob.customer}</h3>
                <p style={{ color: '#0B4F9C', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>{activeJob.issue}</p>
                <div style={{ fontSize: '0.9rem', color: '#475569', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
                  <MapPin size={16} color="#FF6B00" /> {activeJob.address}
                </div>

                <button 
                  onClick={() => alert(`Calling customer ${activeJob.customer} at ${activeJob.phone}`)}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  <Phone size={14} /> Call Customer ({activeJob.phone})
                </button>
              </div>

              {/* OTP Verification to Start Job */}
              <div style={{ gridColumn: 'span 5' }} className="col-mobile-12">
                <div style={{ background: '#F8FAFC', padding: '1.25rem', borderRadius: '16px', border: '1px solid #CBD5E1' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginBottom: '0.4rem' }}>
                    ENTER CUSTOMER'S SAFETY OTP TO START JOB:
                  </label>

                  <input 
                    type="text"
                    maxLength="4"
                    placeholder="4-digit OTP"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #CBD5E1', textAlign: 'center', fontSize: '1.4rem', fontWeight: 900, letterSpacing: '0.3em', outline: 'none', marginBottom: '0.8rem' }}
                  />

                  <button 
                    onClick={() => {
                      if (enteredOtp === activeJob.otpRequired) {
                        alert('OTP Verified successfully! Job started.');
                      } else {
                        alert(`Incorrect OTP! For demo, the correct OTP is ${activeJob.otpRequired}`);
                      }
                    }}
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                  >
                    Verify & Start Timer
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
