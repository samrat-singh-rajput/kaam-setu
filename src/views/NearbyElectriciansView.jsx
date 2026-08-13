import React, { useState } from 'react';
import { 
  MapPin, 
  Star, 
  ShieldCheck, 
  Clock, 
  SlidersHorizontal, 
  Search, 
  Zap, 
  Phone, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function NearbyElectriciansView({ setCurrentView, selectedLocation, setSelectedWorker }) {
  const [distanceFilter, setDistanceFilter] = useState('5km');
  const [minRating, setMinRating] = useState('4.5');
  const [sortBy, setSortBy] = useState('nearest');
  const [selectedProId, setSelectedProId] = useState('ramesh-kumar');

  const electricians = [
    {
      id: 'ramesh-kumar',
      name: 'Ramesh Kumar',
      role: 'Master Electrician',
      rating: 4.9,
      reviewsCount: 184,
      jobsCompleted: 450,
      exp: '8+ Years',
      distance: '0.8 km away',
      eta: '12 mins arrival',
      rate: '₹299/hr',
      location: 'Sector 62, Noida',
      badge: 'Govt Aadhaar & Police Verified',
      tags: ['MCB Repair', '3-Phase Wiring', 'Inverter Setup'],
      phone: '+91 98765 43210',
      lat: 28.6280,
      lng: 77.3649,
      image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'suresh-sharma',
      name: 'Suresh Sharma',
      role: 'Senior Electrician & Technician',
      rating: 4.8,
      reviewsCount: 142,
      jobsCompleted: 380,
      exp: '6+ Years',
      distance: '1.4 km away',
      eta: '18 mins arrival',
      rate: '₹279/hr',
      location: 'Sector 63, Noida',
      badge: 'ITI Certified electrician',
      tags: ['Ceiling Fan', 'Switchboard', 'Chandelier'],
      phone: '+91 98123 45678',
      lat: 28.6310,
      lng: 77.3710,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'amit-verma',
      name: 'Amit Verma',
      role: 'Residential & Commercial Electrician',
      rating: 4.7,
      reviewsCount: 96,
      jobsCompleted: 210,
      exp: '4+ Years',
      distance: '2.1 km away',
      eta: '22 mins arrival',
      rate: '₹249/hr',
      location: 'Indirapuram, Ghaziabad',
      badge: 'KaamSetu Verified Pro',
      tags: ['Short Circuit Repair', 'LED Downlights'],
      phone: '+91 97654 32109',
      lat: 28.6400,
      lng: 77.3800,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'vikram-singh',
      name: 'Vikram Singh',
      role: 'High Voltage & Meter Specialist',
      rating: 4.9,
      reviewsCount: 230,
      jobsCompleted: 610,
      exp: '10+ Years',
      distance: '3.2 km away',
      eta: '28 mins arrival',
      rate: '₹349/hr',
      location: 'Sector 59, Noida',
      badge: 'Master License Holder',
      tags: ['DB Box Setup', 'Industrial Wiring', 'Solar Setup'],
      phone: '+91 99887 76655',
      lat: 28.6180,
      lng: 77.3550,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: 'calc(100vh - 70px)' }}>
      
      {/* Top Filter Bar */}
      <div style={{ background: '#ffffff', borderBottom: '1px solid var(--border-light)', padding: '1rem 0', sticky: 'top', top: '70px', zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0B4F9C', fontWeight: 700 }}>
              <Zap size={22} color="#FF6B00" />
              <span style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>Electricians Near {selectedLocation}</span>
            </div>
            <span className="badge badge-verified">
              4 Pros Available Now
            </span>
          </div>

          {/* Filter Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
              <SlidersHorizontal size={16} color="#64748B" />
              <span>Distance:</span>
              <select 
                value={distanceFilter} 
                onChange={(e) => setDistanceFilter(e.target.value)}
                style={{ padding: '0.35rem 0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem', outline: 'none' }}
              >
                <option value="2km">Within 2 km</option>
                <option value="5km">Within 5 km</option>
                <option value="10km">Within 10 km</option>
              </select>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
              <span>Rating:</span>
              <select 
                value={minRating} 
                onChange={(e) => setMinRating(e.target.value)}
                style={{ padding: '0.35rem 0.6rem', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '0.85rem', outline: 'none' }}
              >
                <option value="4.5">4.5★ & Above</option>
                <option value="4.0">4.0★ & Above</option>
                <option value="all">All Ratings</option>
              </select>
            </div>

            <button 
              onClick={() => setCurrentView('compare')}
              className="btn btn-outline btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}
            >
              <span>Compare Pros Side-by-Side</span>
            </button>
          </div>

        </div>
      </div>

      {/* Split Map + List Layout */}
      <div className="container" style={{ padding: '1.5rem 1.5rem 3rem 1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '1.5rem', minHeight: '650px' }}>
          
          {/* Left Column: Electrician Cards List (7 Cols) */}
          <div style={{ gridColumn: 'span 7' }} className="col-mobile-12">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {electricians.map((pro) => {
                const isSelected = selectedProId === pro.id;
                return (
                  <div 
                    key={pro.id}
                    className="glass-card"
                    onClick={() => setSelectedProId(pro.id)}
                    style={{
                      padding: '1.25rem',
                      border: isSelected ? '2px solid var(--primary-blue)' : '1px solid var(--border-light)',
                      boxShadow: isSelected ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                      background: isSelected ? '#FFFFFF' : '#FFFFFF',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap' }}>
                      <img 
                        src={pro.image} 
                        alt={pro.name} 
                        style={{ width: '85px', height: '85px', borderRadius: '16px', objectFit: 'cover' }} 
                      />

                      <div style={{ flex: 1, minWidth: '220px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>{pro.name}</h3>
                              <ShieldCheck size={18} color="#10B981" title="Govt Verified" />
                            </div>
                            <div style={{ color: '#0B4F9C', fontSize: '0.88rem', fontWeight: 600 }}>{pro.role}</div>
                          </div>

                          <div style={{ textAlign: 'right' }}>
                            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A' }}>{pro.rate}</div>
                            <span style={{ fontSize: '0.72rem', color: '#64748B' }}>Fixed Upfront Rate</span>
                          </div>
                        </div>

                        {/* Ratings & Distance Metrics */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                          <span className="rating-pill">
                            <Star size={13} fill="#D97706" /> {pro.rating} ({pro.reviewsCount})
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.82rem', color: '#64748B', fontWeight: 600 }}>
                            <MapPin size={14} color="#FF6B00" /> {pro.distance}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.82rem', color: '#10B981', fontWeight: 700 }}>
                            <Clock size={14} /> {pro.eta}
                          </span>
                        </div>

                        {/* Skill Tags */}
                        <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.8rem', flexWrap: 'wrap' }}>
                          {pro.tags.map((t) => (
                            <span key={t} style={{ background: '#F1F5F9', color: '#475569', fontSize: '0.75rem', padding: '0.2rem 0.5rem', borderRadius: '6px', fontWeight: 500 }}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Footer Actions inside Card */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.2rem', paddingTop: '0.9rem', borderTop: '1px solid #F1F5F9' }}>
                      <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <CheckCircle2 size={15} /> 100% Aadhaar & Background Verified
                      </span>

                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (setSelectedWorker) setSelectedWorker(pro);
                            setCurrentView('worker-profile');
                          }}
                          className="btn btn-secondary btn-sm"
                        >
                          View Profile
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            if (setSelectedWorker) setSelectedWorker(pro);
                            setCurrentView('booking-flow');
                          }}
                          className="btn btn-accent btn-sm"
                        >
                          Book Instantly
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Mock Map View (5 Cols) */}
          <div style={{ gridColumn: 'span 5' }} className="col-mobile-12">
            <div style={{
              background: '#E2E8F0',
              borderRadius: '20px',
              height: '100%',
              minHeight: '480px',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid var(--border-medium)',
              boxShadow: 'var(--shadow-md)',
              backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
              backgroundSize: '20px 20px'
            }}>
              
              {/* Map Controls Header Overlay */}
              <div style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                right: '1rem',
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(8px)',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justify: 'space-between',
                boxShadow: 'var(--shadow-sm)',
                zIndex: 10
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 700, color: '#0F172A' }}>
                  <MapPin size={16} color="#FF6B00" />
                  <span>GPS Radar: {selectedLocation}</span>
                </div>
                <span className="badge badge-verified" style={{ fontSize: '0.7rem' }}>
                  Live GPS Track
                </span>
              </div>

              {/* Map Mock Pins */}
              {electricians.map((pro, index) => {
                const isSelected = selectedProId === pro.id;
                const topPos = `${25 + index * 18}%`;
                const leftPos = `${30 + (index % 2) * 35}%`;

                return (
                  <div 
                    key={pro.id}
                    onClick={() => setSelectedProId(pro.id)}
                    style={{
                      position: 'absolute',
                      top: topPos,
                      left: leftPos,
                      cursor: 'pointer',
                      zIndex: isSelected ? 20 : 5,
                      transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                      transition: 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }}
                  >
                    <div style={{
                      background: isSelected ? '#FF6B00' : '#0B4F9C',
                      color: '#ffffff',
                      padding: '0.4rem 0.75rem',
                      borderRadius: '20px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      whiteSpace: 'nowrap'
                    }}>
                      <Zap size={14} fill="#fff" />
                      <span>{pro.name.split(' ')[0]} • {pro.rate}</span>
                    </div>

                    <div style={{
                      width: 0,
                      height: 0,
                      borderLeft: '6px solid transparent',
                      borderRight: '6px solid transparent',
                      borderTop: `8px solid ${isSelected ? '#FF6B00' : '#0B4F9C'}`,
                      margin: '0 auto'
                    }} />
                  </div>
                );
              })}

              {/* User Location Pulse Pin in Center */}
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '48%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                zIndex: 4
              }}>
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#0B4F9C',
                  border: '3px solid #ffffff',
                  boxShadow: '0 0 20px rgba(11, 79, 156, 0.8)'
                }} className="pulse-green" />
                <span style={{ fontSize: '0.72rem', fontWeight: 800, background: '#0F172A', color: '#fff', padding: '0.15rem 0.5rem', borderRadius: '4px', marginTop: '4px', display: 'inline-block' }}>
                  YOUR LOCATION
                </span>
              </div>

              {/* Bottom Selected Pro Floating Sheet */}
              {selectedProId && (
                <div style={{
                  position: 'absolute',
                  bottom: '1rem',
                  left: '1rem',
                  right: '1rem',
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '1rem',
                  boxShadow: 'var(--shadow-xl)',
                  border: '1px solid var(--border-medium)',
                  zIndex: 30
                }}>
                  {(() => {
                    const activePro = electricians.find(p => p.id === selectedProId);
                    if (!activePro) return null;
                    return (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                          <img src={activePro.image} alt={activePro.name} style={{ width: '50px', height: '50px', borderRadius: '12px', objectFit: 'cover' }} />
                          <div>
                            <h4 style={{ fontSize: '1rem', marginBottom: '0.1rem' }}>{activePro.name}</h4>
                            <div style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: 700 }}>{activePro.eta} • {activePro.distance}</div>
                          </div>
                        </div>

                        <button 
                          onClick={() => {
                            if (setSelectedWorker) setSelectedWorker(activePro);
                            setCurrentView('booking-flow');
                          }}
                          className="btn btn-accent btn-sm"
                        >
                          Book {activePro.rate}
                        </button>
                      </div>
                    );
                  })()}
                </div>
              )}

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
