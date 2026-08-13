import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Download, 
  Star, 
  User, 
  ShieldCheck, 
  Zap, 
  RotateCcw,
  Calendar,
  MessageSquare
} from 'lucide-react';

export default function UserDashboardView({ setCurrentView, bookingDetails }) {
  const [activeTab, setActiveTab] = useState('bookings');

  const activeBooking = bookingDetails || {
    bookingId: 'KS-892401',
    workerName: 'Ramesh Kumar',
    role: 'Master Electrician',
    issue: 'Switchboard & Socket Repair',
    status: 'In Transit',
    eta: '14 mins',
    totalAmount: '₹168',
    otp: 4892,
    phone: '+91 98765 43210'
  };

  const pastBookings = [
    {
      id: 'KS-781920',
      date: '02 Aug 2026',
      service: 'AC Gas Refill & Servicing',
      pro: 'Vikram Singh',
      amount: '₹849',
      status: 'Completed',
      rating: 5
    },
    {
      id: 'KS-620194',
      date: '18 Jul 2026',
      service: 'Basin Drain Pipe Unclogging',
      pro: 'Suresh Sharma',
      amount: '₹349',
      status: 'Completed',
      rating: 5
    }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        
        {/* User Dashboard Header */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.8rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#0B4F9C', color: '#ffffff', fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              AS
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem', color: '#0F172A' }}>Welcome Back, Anuj Singh</h1>
              <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Sector 62, Noida • +91 98765 00000</p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button 
              onClick={() => setCurrentView('nearby')}
              className="btn btn-accent btn-sm"
            >
              + Book New Service
            </button>
          </div>
        </div>

        {/* Active Booking Card (If Any) */}
        {activeBooking && (
          <div style={{ background: 'linear-gradient(135deg, #0B4F9C, #1E40AF)', color: '#ffffff', borderRadius: '20px', padding: '1.8rem', boxShadow: 'var(--shadow-lg)', marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge" style={{ background: '#FF6B00', color: '#fff', fontSize: '0.78rem' }}>
                ⚡ ACTIVE DISPATCH IN PROGRESS
              </span>
              <span style={{ fontSize: '0.88rem', color: '#BFDBFE' }}>Booking ID: #{activeBooking.bookingId}</span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.2rem', color: '#ffffff' }}>{activeBooking.workerName}</h3>
                <div style={{ color: '#93C5FD', fontSize: '0.92rem', marginBottom: '0.6rem' }}>{activeBooking.issue}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '0.88rem' }}>
                  <span style={{ background: 'rgba(255,255,255,0.15)', padding: '0.2rem 0.6rem', borderRadius: '6px' }}>
                    Status: <strong>{activeBooking.status}</strong>
                  </span>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>ETA: {activeBooking.eta}</span>
                </div>
              </div>

              {/* OTP & Action Box */}
              <div style={{ background: '#ffffff', color: '#0F172A', padding: '1rem 1.25rem', borderRadius: '14px', textAlign: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 700, display: 'block' }}>START OTP CODE</span>
                <strong style={{ fontSize: '1.6rem', color: '#FF6B00', letterSpacing: '0.15em' }}>{activeBooking.otp}</strong>
                <button 
                  onClick={() => alert(`Calling ${activeBooking.workerName} at ${activeBooking.phone}`)}
                  className="btn btn-primary btn-sm"
                  style={{ marginTop: '0.6rem', width: '100%', fontSize: '0.78rem' }}
                >
                  <Phone size={14} /> Call Pro
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Tabs */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '2px solid #E2E8F0', marginBottom: '2rem' }}>
          <button 
            onClick={() => setActiveTab('bookings')}
            style={{
              padding: '0.8rem 1.2rem',
              fontWeight: 700,
              fontSize: '0.95rem',
              borderBottom: activeTab === 'bookings' ? '3px solid var(--primary-blue)' : 'none',
              color: activeTab === 'bookings' ? 'var(--primary-blue)' : '#64748B'
            }}
          >
            Service History & Invoices
          </button>
        </div>

        {/* Past Bookings Table */}
        <div style={{ background: '#ffffff', borderRadius: '20px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#64748B', fontSize: '0.82rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.5rem' }}>Booking ID & Date</th>
                <th style={{ padding: '1rem' }}>Service & Pro</th>
                <th style={{ padding: '1rem' }}>Amount</th>
                <th style={{ padding: '1rem' }}>Status</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pastBookings.map((b) => (
                <tr key={b.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '1.2rem 1.5rem' }}>
                    <strong style={{ display: 'block', color: '#0F172A', fontSize: '0.92rem' }}>#{b.id}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#64748B' }}>{b.date}</span>
                  </td>

                  <td style={{ padding: '1.2rem' }}>
                    <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '0.92rem' }}>{b.service}</div>
                    <span style={{ fontSize: '0.82rem', color: '#0B4F9C' }}>Pro: {b.pro}</span>
                  </td>

                  <td style={{ padding: '1.2rem', fontWeight: 800, color: '#0F172A' }}>
                    {b.amount}
                  </td>

                  <td style={{ padding: '1.2rem' }}>
                    <span className="badge badge-verified">{b.status}</span>
                  </td>

                  <td style={{ padding: '1.2rem 1.5rem', textAlign: 'right' }}>
                    <button 
                      onClick={() => alert(`Downloading official PDF GST invoice for ${b.id}`)}
                      className="btn btn-secondary btn-sm"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                    >
                      <Download size={14} /> PDF Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
