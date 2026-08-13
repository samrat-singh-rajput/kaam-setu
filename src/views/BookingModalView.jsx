import React, { useState } from 'react';
import { 
  CheckCircle2, 
  MapPin, 
  Clock, 
  Upload, 
  CreditCard, 
  ShieldCheck, 
  ArrowLeft, 
  Zap, 
  Calendar, 
  FileText,
  AlertCircle
} from 'lucide-react';

export default function BookingModalView({ setCurrentView, selectedWorker, selectedLocation, setBookingDetails }) {
  const [selectedIssue, setSelectedIssue] = useState('switchboard');
  const [urgency, setUrgency] = useState('instant');
  const [scheduledTime, setScheduledTime] = useState('Today, 4:00 PM');
  const [paymentMode, setPaymentMode] = useState('upi');
  const [addressDetails, setAddressDetails] = useState('Flat 402, Sunshine Apartments, Sector 62, Noida');
  const [jobNote, setJobNote] = useState('Sparks coming from bedroom switchboard when turning on AC.');

  const worker = selectedWorker || {
    name: 'Ramesh Kumar',
    role: 'Master Electrician',
    rating: 4.9,
    rate: '₹299/hr',
    eta: '12 mins arrival',
    image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80'
  };

  const issuesList = [
    { id: 'switchboard', name: 'Switchboard / Socket Repair', price: 149 },
    { id: 'fan', name: 'Ceiling Fan Installation', price: 199 },
    { id: 'mcb', name: 'MCB Tripping / Fuse Box', price: 299 },
    { id: 'rewiring', name: 'Complete Room Wiring', price: 799 }
  ];

  const selectedIssueObj = issuesList.find(i => i.id === selectedIssue) || issuesList[0];
  const basePrice = selectedIssueObj.price;
  const platformFee = 19;
  const totalPayable = basePrice + platformFee;

  const handleConfirm = () => {
    const bDetails = {
      bookingId: 'KS-' + Math.floor(100000 + Math.random() * 900000),
      worker: worker,
      issue: selectedIssueObj.name,
      address: addressDetails,
      totalAmount: totalPayable,
      paymentMode: paymentMode,
      otp: Math.floor(1000 + Math.random() * 9000),
      eta: '14 minutes'
    };
    if (setBookingDetails) setBookingDetails(bDetails);
    setCurrentView('booking-confirmed');
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '850px', margin: '0 auto' }}>
        
        {/* Header Bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <button 
            onClick={() => setCurrentView('worker-profile')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem' }}
          >
            <ArrowLeft size={18} />
            <span>Cancel & Back to Profile</span>
          </button>
          
          <span className="badge badge-verified">
            <ShieldCheck size={14} /> 100% Upfront Price Guarantee
          </span>
        </div>

        {/* Main Booking Card Container */}
        <div style={{ background: '#ffffff', borderRadius: '24px', padding: '2rem', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-light)' }}>
          
          {/* Selected Worker Info Summary Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', padding: '1rem 1.25rem', background: '#F1F5F9', borderRadius: '16px', marginBottom: '2rem' }}>
            <img src={worker.image} alt={worker.name} style={{ width: '60px', height: '60px', borderRadius: '14px', objectFit: 'cover' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>Booking Professional</div>
              <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>{worker.name}</h3>
              <div style={{ fontSize: '0.85rem', color: '#059669', fontWeight: 700 }}>{worker.role} • {worker.eta}</div>
            </div>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0B4F9C' }}>{worker.rate}</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
            
            {/* Left Column: Form Steps (7 Cols) */}
            <div style={{ gridColumn: 'span 7' }} className="col-mobile-12">
              
              {/* Step 1: Select Service Issue */}
              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.6rem' }}>
                  1. SELECT ELECTRICAL ISSUE:
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {issuesList.map((iss) => (
                    <div 
                      key={iss.id}
                      onClick={() => setSelectedIssue(iss.id)}
                      style={{
                        padding: '0.8rem 1rem',
                        borderRadius: '12px',
                        border: selectedIssue === iss.id ? '2px solid var(--primary-blue)' : '1px solid #CBD5E1',
                        background: selectedIssue === iss.id ? '#EFF6FF' : '#ffffff',
                        cursor: 'pointer',
                        display: 'flex',
                        justify: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <span style={{ fontSize: '0.92rem', fontWeight: 600, color: '#0F172A' }}>{iss.name}</span>
                      <strong style={{ color: '#FF6B00' }}>₹{iss.price}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 2: Schedule & Urgency */}
              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.6rem' }}>
                  2. WHEN DO YOU NEED ARRIVAL?
                </label>
                <div style={{ display: 'flex', gap: '0.8rem' }}>
                  <button 
                    onClick={() => setUrgency('instant')}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '12px',
                      border: urgency === 'instant' ? '2px solid var(--accent-orange)' : '1px solid #CBD5E1',
                      background: urgency === 'instant' ? '#FFF7ED' : '#ffffff',
                      fontWeight: 700,
                      color: urgency === 'instant' ? '#FF6B00' : '#475569',
                      fontSize: '0.88rem'
                    }}
                  >
                    ⚡ Urgent (Within 15 mins)
                  </button>

                  <button 
                    onClick={() => setUrgency('scheduled')}
                    style={{
                      flex: 1,
                      padding: '0.75rem',
                      borderRadius: '12px',
                      border: urgency === 'scheduled' ? '2px solid var(--primary-blue)' : '1px solid #CBD5E1',
                      background: urgency === 'scheduled' ? '#EFF6FF' : '#ffffff',
                      fontWeight: 700,
                      color: urgency === 'scheduled' ? '#0B4F9C' : '#475569',
                      fontSize: '0.88rem'
                    }}
                  >
                    📅 Schedule Later
                  </button>
                </div>
              </div>

              {/* Step 3: Address Confirmation */}
              <div style={{ marginBottom: '1.8rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.6rem' }}>
                  3. SERVICE ADDRESS:
                </label>
                <textarea 
                  rows="2"
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '12px',
                    border: '1px solid #CBD5E1',
                    fontSize: '0.9rem',
                    color: '#0F172A',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Step 4: Optional Notes & Photo Attachment */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.6rem' }}>
                  4. ISSUE DESCRIPTION & PHOTO (OPTIONAL):
                </label>
                <input 
                  type="text"
                  value={jobNote}
                  onChange={(e) => setJobNote(e.target.value)}
                  placeholder="Describe the issue for Ramesh..."
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', border: '1px solid #CBD5E1', outline: 'none', fontSize: '0.88rem', marginBottom: '0.6rem' }}
                />
                
                <div style={{
                  border: '2px dashed #CBD5E1',
                  borderRadius: '12px',
                  padding: '0.8rem',
                  textAlign: 'center',
                  background: '#F8FAFC',
                  color: '#64748B',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}>
                  <Upload size={18} style={{ display: 'block', margin: '0 auto 0.2rem auto' }} />
                  <span>Click to attach photo of switchboard / wire damage</span>
                </div>
              </div>

            </div>

            {/* Right Column: Price Summary & Payment Selection (5 Cols) */}
            <div style={{ gridColumn: 'span 5' }} className="col-mobile-12">
              <div style={{ background: '#F8FAFC', padding: '1.5rem', borderRadius: '20px', border: '1px solid #E2E8F0' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: '#0F172A' }}>Upfront Fare Breakdown</h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.88rem', color: '#475569', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>{selectedIssueObj.name}</span>
                    <strong style={{ color: '#0F172A' }}>₹{basePrice}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Safety & Insurance Coverage</span>
                    <strong style={{ color: '#0F172A' }}>₹{platformFee}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981', fontWeight: 600 }}>
                    <span>First Booking Discount</span>
                    <span>-₹0</span>
                  </div>
                  <div style={{ borderTop: '1px dashed #CBD5E1', paddingTop: '0.6rem', marginTop: '0.4rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 800, color: '#0F172A' }}>
                    <span>Total Amount</span>
                    <span style={{ color: '#FF6B00' }}>₹{totalPayable}</span>
                  </div>
                </div>

                {/* Payment Options */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 800, color: '#334155', marginBottom: '0.5rem' }}>
                    PAYMENT METHOD:
                  </label>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem', borderRadius: '8px', background: '#ffffff', border: '1px solid #E2E8F0', cursor: 'pointer', fontSize: '0.85rem' }}>
                      <input type="radio" name="pay" checked={paymentMode === 'upi'} onChange={() => setPaymentMode('upi')} />
                      <span>Instant UPI (GPay / PhonePe / Paytm)</span>
                    </label>

                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.6rem', borderRadius: '8px', background: '#ffffff', border: '1px solid #E2E8F0', cursor: 'pointer', fontSize: '0.85rem' }}>
                      <input type="radio" name="pay" checked={paymentMode === 'cash'} onChange={() => setPaymentMode('cash')} />
                      <span>Pay Cash After Work Completion</span>
                    </label>
                  </div>
                </div>

                <button 
                  onClick={handleConfirm}
                  className="btn btn-accent btn-lg" 
                  style={{ width: '100%', fontSize: '1.05rem', fontWeight: 800 }}
                >
                  Confirm Booking (₹{totalPayable})
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', color: '#64748B', marginTop: '0.8rem', textAlign: 'center', justifyContent: 'center' }}>
                  <ShieldCheck size={14} color="#10B981" />
                  <span>30-Day Money-Back Guarantee</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
