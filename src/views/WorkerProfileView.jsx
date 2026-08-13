import React, { useState } from 'react';
import { 
  Star, 
  ShieldCheck, 
  MapPin, 
  Clock, 
  Phone, 
  MessageSquare, 
  Award, 
  CheckCircle2, 
  Zap, 
  FileText, 
  ThumbsUp,
  Share2,
  Heart,
  ArrowLeft,
  Calendar,
  Layers
} from 'lucide-react';

export default function WorkerProfileView({ setCurrentView, selectedWorker, setSelectedWorker }) {
  const [activeTab, setActiveTab] = useState('overview');

  const pro = selectedWorker || {
    id: 'ramesh-kumar',
    name: 'Ramesh Kumar',
    role: 'Master Senior Electrician',
    rating: 4.9,
    reviewsCount: 184,
    jobsCompleted: 450,
    exp: '8+ Years',
    eta: '12 mins arrival',
    rate: '₹299/hr',
    location: 'Sector 62, Noida (Serves within 10 km)',
    badge: 'Govt Aadhaar & Police Verified',
    image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80',
    phone: '+91 98765 43210',
    bio: 'Government ITI Certified Master Electrician with over 8 years of hands-on experience in residential rewiring, heavy industrial DB box setups, inverter line installation, and short circuit troubleshooting.'
  };

  const rateCard = [
    { service: 'General Inspection & Fault Diagnosis', price: '₹199', desc: 'Complete line checkup with multimeter & circuit safety test.' },
    { service: 'Switchboard / Socket Installation', price: '₹149', desc: 'Per board fitting with copper lugs and safety insulation.' },
    { service: 'Ceiling Fan / Chandelier Fitting', price: '₹199', desc: 'Heavy anchor rod drilling & balance calibration.' },
    { service: 'MCB / Main Line Fuse Replacement', price: '₹299', desc: 'Single phase or 3-phase heavy load breaker installation.' },
    { service: 'Complete Room Rewiring', price: '₹799', desc: 'Concealed PVC pipe copper wiring with earthing test.' }
  ];

  const portfolio = [
    { title: 'Commercial DB Box Wiring', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80' },
    { title: 'Modular Switchboard Setup', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&auto=format&fit=crop&q=80' },
    { title: 'Chandelier LED Mounting', image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=500&auto=format&fit=crop&q=80' }
  ];

  const reviews = [
    {
      name: 'Dr. Alok Verma',
      date: '2 days ago',
      rating: 5,
      comment: 'Ramesh arrived within 15 minutes of booking! Fixed a critical MCB short circuit in my clinic very professionally. Upfront rate card pricing without any extra demand.',
      verified: true
    },
    {
      name: 'Priya Sharma',
      date: '1 week ago',
      rating: 5,
      comment: 'Excellent work installing our living room chandelier and 4 modular switchboards. Highly polite, clean worker, brought all necessary tools.',
      verified: true
    }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Back Button Bar */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '0.8rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button 
            onClick={() => setCurrentView('nearby')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem' }}
          >
            <ArrowLeft size={18} />
            <span>Back to Nearby Pros</span>
          </button>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <button className="btn btn-secondary btn-sm" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Share2 size={15} /> Share
            </button>
            <button 
              onClick={() => setCurrentView('compare')}
              className="btn btn-outline btn-sm"
            >
              Compare with others
            </button>
          </div>
        </div>
      </div>

      {/* Main Profile Header Hero */}
      <div className="container" style={{ marginTop: '1.5rem' }}>
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '2rem',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--border-light)',
          marginBottom: '2rem'
        }}>
          
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
            {/* Pro Image & Badge */}
            <div style={{ position: 'relative' }}>
              <img 
                src={pro.image} 
                alt={pro.name} 
                style={{ width: '130px', height: '130px', borderRadius: '24px', objectFit: 'cover', border: '4px solid #ffffff', boxShadow: 'var(--shadow-lg)' }} 
              />
              <div style={{
                position: 'absolute',
                bottom: '-8px',
                left: '50%',
                transform: 'translateX(-50%)',
                background: '#10B981',
                color: '#ffffff',
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '0.2rem 0.6rem',
                borderRadius: '9999px',
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '0.2rem'
              }}>
                <ShieldCheck size={14} /> VERIFIED
              </div>
            </div>

            {/* Main Info */}
            <div style={{ flex: 1, minWidth: '280px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <h1 style={{ fontSize: '2rem', marginBottom: '0.2rem', color: '#0F172A' }}>{pro.name}</h1>
                  <div style={{ color: 'var(--primary-blue)', fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                    {pro.role}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap' }}>
                    <span className="rating-pill" style={{ fontSize: '0.95rem', padding: '0.3rem 0.75rem' }}>
                      <Star size={16} fill="#D97706" /> {pro.rating} ({pro.reviewsCount} verified reviews)
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.9rem', color: '#64748B' }}>
                      <MapPin size={16} color="#FF6B00" /> {pro.location}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0F172A' }}>{pro.rate}</div>
                  <span style={{ fontSize: '0.8rem', color: '#64748B', display: 'block' }}>Standard Hourly Rate</span>
                </div>
              </div>

              {/* Badges Grid */}
              <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.2rem', flexWrap: 'wrap' }}>
                <span className="badge badge-verified">
                  <ShieldCheck size={14} /> Aadhaar Verified
                </span>
                <span className="badge badge-verified">
                  <CheckCircle2 size={14} /> Police Clearance OK
                </span>
                <span className="badge badge-primary">
                  <Award size={14} /> Govt ITI Certificate
                </span>
                <span className="badge badge-orange">
                  <Clock size={14} /> {pro.eta}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Cards Row */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
            marginTop: '2rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid #E2E8F0'
          }}>
            <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>COMPLETED JOBS</span>
              <strong style={{ fontSize: '1.3rem', color: '#0F172A' }}>{pro.jobsCompleted}+</strong>
            </div>

            <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>EXPERIENCE</span>
              <strong style={{ fontSize: '1.3rem', color: '#0F172A' }}>{pro.exp}</strong>
            </div>

            <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>ON-TIME RATE</span>
              <strong style={{ fontSize: '1.3rem', color: '#10B981' }}>99%</strong>
            </div>

            <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', textAlign: 'center' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block' }}>RE-BOOKING RATE</span>
              <strong style={{ fontSize: '1.3rem', color: '#0B4F9C' }}>94%</strong>
            </div>
          </div>

        </div>

        {/* Content Layout Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
          
          {/* Left Column: Details, Rate Card & Portfolio (8 Cols) */}
          <div style={{ gridColumn: 'span 8' }} className="col-mobile-12">
            
            {/* Bio Card */}
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.8rem' }}>About Ramesh</h3>
              <p style={{ color: '#475569', fontSize: '0.95rem', lineHeight: 1.6 }}>{pro.bio}</p>
            </div>

            {/* Rate Card Table */}
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={20} color="#FF6B00" />
                <span>Ramesh's Standard Rate Card</span>
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {rateCard.map((rc, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.8rem 1rem', background: '#F8FAFC', borderRadius: '12px' }}>
                    <div>
                      <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>{rc.service}</strong>
                      <span style={{ fontSize: '0.82rem', color: '#64748B' }}>{rc.desc}</span>
                    </div>
                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0B4F9C' }}>{rc.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Portfolio Gallery */}
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', marginBottom: '1.5rem', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Past Work Portfolio</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {portfolio.map((item, idx) => (
                  <div key={idx} style={{ borderRadius: '14px', overflow: 'hidden', border: '1px solid #E2E8F0' }}>
                    <img src={item.image} alt={item.title} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                    <div style={{ padding: '0.6rem 0.8rem', fontSize: '0.85rem', fontWeight: 700, color: '#334155' }}>
                      {item.title}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Customer Reviews Section */}
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Verified Customer Reviews ({pro.reviewsCount})</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {reviews.map((rev, idx) => (
                  <div key={idx} style={{ borderBottom: '1px solid #F1F5F9', paddingBottom: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <strong style={{ fontSize: '0.95rem', color: '#0F172A' }}>{rev.name}</strong>
                        <span className="badge badge-verified" style={{ fontSize: '0.68rem' }}>Verified Booking</span>
                      </div>
                      <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>{rev.date}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '0.2rem', marginBottom: '0.4rem' }}>
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#D97706" color="#D97706" />
                      ))}
                    </div>

                    <p style={{ fontSize: '0.88rem', color: '#475569' }}>{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Sticky Action Box (4 Cols) */}
          <div style={{ gridColumn: 'span 4' }} className="col-mobile-12">
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '1.5rem',
              border: '2px solid var(--accent-orange)',
              boxShadow: 'var(--shadow-xl)',
              position: 'sticky',
              top: '100px'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.85rem', color: '#64748B' }}>Instant Home Visit Rate</span>
                <div style={{ fontSize: '2.2rem', fontWeight: 800, color: '#0F172A' }}>
                  ₹299 <span style={{ fontSize: '1rem', color: '#64748B', fontWeight: 500 }}>/ hour</span>
                </div>
                <span className="badge badge-verified" style={{ marginTop: '0.4rem' }}>
                  ⚡ Guaranteed 12-Min Arrival
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <button 
                  onClick={() => {
                    if (setSelectedWorker) setSelectedWorker(pro);
                    setCurrentView('booking-flow');
                  }}
                  className="btn btn-accent btn-lg" 
                  style={{ width: '100%' }}
                >
                  Book Ramesh Kumar Now
                </button>

                <button 
                  onClick={() => alert(`Calling Ramesh Kumar directly at ${pro.phone}`)}
                  className="btn btn-outline btn-lg" 
                  style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                >
                  <Phone size={18} />
                  <span>Call {pro.phone}</span>
                </button>
              </div>

              <div style={{ background: '#ECFDF5', padding: '0.9rem', borderRadius: '12px', border: '1px solid #A7F3D0', fontSize: '0.82rem', color: '#047857' }}>
                <strong>KaamSetu Safety Shield:</strong> Pay only after job completion. Covered by 30-day rework warranty.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
