import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Mic, 
  Sparkles, 
  BadgeCheck, 
  ShieldCheck, 
  Star, 
  Zap,
  ChevronRight,
  Wrench,
  Hammer,
  Wind,
  Paintbrush,
  Home,
  Tv
} from 'lucide-react';

export default function LandingView({ setCurrentView, selectedLocation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationInput, setLocationInput] = useState(selectedLocation || 'Noida, Sector 62');

  const STITCH_HERO_WORKER_GROUP_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_w9h592CoEDRTtrD2k1hDkCPcWeybYkvqoVbAqNRm8q3JAOSeot6Eg_Hl3BHpDem7kKik19zfgV01fx5xys4QlJiJ69l4iXj2rNpd2YyKazi_1NtOyE7B2igmSenDtmse0KN8ZNtLQiWsTlh5P9fNeiDjsX7bIMx-3UDUmELAJNO0C8lNMcUrPlnt0tMwdU_0RcXvUhK6eDUL8d8FoB5uJP4rBWEPwRBa1J0eU2nzDXKj3QG87WG_";

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (setCurrentView) setCurrentView('nearby');
  };

  const categories = [
    { id: 'electrician', name: 'Electrician', icon: Zap, prosCount: '3,240', rate: '₹299/hr', color: '#FB7800', tag: '15 Min Arrival' },
    { id: 'plumber', name: 'Plumbing', icon: Wrench, prosCount: '2,810', rate: '₹349/hr', color: '#0284C7', tag: '24x7 Emergency' },
    { id: 'carpenter', name: 'Carpentry', icon: Hammer, prosCount: '1,950', rate: '₹399/hr', color: '#D97706', tag: 'Furniture Specialist' },
    { id: 'ac', name: 'AC Servicing', icon: Wind, prosCount: '1,420', rate: '₹499/visit', color: '#059669', tag: 'Free 30-Day Warranty' },
    { id: 'painter', name: 'Painting', icon: Paintbrush, prosCount: '1,100', rate: '₹499/room', color: '#7C3AED', tag: 'Asian Paints Pros' },
    { id: 'mason', name: 'Masonry', icon: Home, prosCount: '880', rate: '₹599/day', color: '#EA580C', tag: 'Tile & Marble' },
    { id: 'cleaner', name: 'Deep Cleaning', icon: Sparkles, prosCount: '1,650', rate: '₹699', color: '#06B6D4', tag: 'Eco-Friendly' },
    { id: 'appliance', name: 'Appliance Repair', icon: Tv, prosCount: '1,200', rate: '₹249', color: '#E11D48', tag: 'TV, Fridge, Machine' },
  ];

  return (
    <div style={{ backgroundColor: '#F9F9FF', minHeight: '100vh' }}>
      
      {/* Stitch Source of Truth Hero Section */}
      <section style={{
        position: 'relative',
        paddingTop: '4rem',
        paddingBottom: '6rem',
        overflow: 'hidden'
      }}>
        
        {/* Background Ambient Glows */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          zIndex: 0,
          pointerEvents: 'none'
        }}>
          <div style={{
            position: 'absolute',
            top: '-10%',
            right: '-5%',
            width: '50%',
            height: '50%',
            background: 'rgba(171, 199, 255, 0.25)',
            borderRadius: '50%',
            filter: 'blur(100px)'
          }} />
          <div style={{
            position: 'absolute',
            bottom: '-10%',
            left: '-10%',
            width: '40%',
            height: '40%',
            background: 'rgba(255, 219, 200, 0.35)',
            borderRadius: '50%',
            filter: 'blur(100px)'
          }} />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            gap: '3rem',
            maxWidth: '1200px',
            margin: '0 auto'
          }} className="hero-flex-layout">
            
            {/* Left Hero Content */}
            <div style={{ flex: 1, textAlign: 'left' }} className="hero-text-content">
              
              {/* Powered by Setu AI Badge */}
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: '#E7E8EF',
                color: '#00346F',
                padding: '0.375rem 0.875rem',
                borderRadius: '9999px',
                marginBottom: '1.5rem',
                border: '1px solid rgba(194, 198, 211, 0.4)',
                fontSize: '0.875rem',
                fontWeight: 600
              }}>
                <Sparkles size={16} color="#00346F" />
                <span>Powered by Setu AI</span>
              </div>

              {/* Main Headline */}
              <h1 style={{
                fontFamily: 'Plus Jakarta Sans, sans-serif',
                fontSize: 'clamp(2.5rem, 5vw, 3.75rem)',
                fontWeight: 800,
                color: '#00346F',
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
                marginBottom: '1.5rem'
              }}>
                Har Kaam Ka <br className="hidden-mobile" />
                <span style={{ color: '#FB7800' }}>Sahi Insaan</span>
              </h1>

              {/* Subtitle */}
              <p style={{
                fontSize: '1.125rem',
                color: '#424751',
                lineHeight: 1.6,
                marginBottom: '2.5rem',
                maxWidth: '600px'
              }}>
                Find trusted local workers and services near you, compare options, and get your work done with confidence.
              </p>

              {/* Smart Search Box Component */}
              <form onSubmit={handleSearch} style={{
                backgroundColor: '#FFFFFF',
                padding: '0.5rem',
                borderRadius: '0.75rem',
                boxShadow: '0 8px 24px rgba(0, 74, 153, 0.08)',
                border: '1px solid rgba(194, 198, 211, 0.3)',
                maxWidth: '720px',
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '1.5rem'
              }} className="smart-search-box">
                
                {/* Search Input */}
                <div style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#F3F3FA',
                  borderRadius: '0.5rem',
                  padding: '0.75rem 1rem'
                }}>
                  <Search size={20} color="#737783" style={{ marginRight: '0.75rem', flexShrink: 0 }} />
                  <input 
                    type="text" 
                    placeholder="What work do you need help with?" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      outline: 'none',
                      fontSize: '0.95rem',
                      color: '#191C21',
                      fontWeight: 500
                    }}
                  />
                  <button type="button" style={{ color: '#00346F', marginLeft: '0.5rem', padding: '0.25rem' }} title="Voice Search">
                    <Mic size={18} />
                  </button>
                </div>

                {/* Location Input */}
                <div style={{
                  width: '200px',
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: '#F3F3FA',
                  borderRadius: '0.5rem',
                  padding: '0.75rem 1rem'
                }} className="location-input-field">
                  <MapPin size={18} color="#737783" style={{ marginRight: '0.5rem', flexShrink: 0 }} />
                  <input 
                    type="text" 
                    placeholder="Location" 
                    value={locationInput}
                    onChange={(e) => setLocationInput(e.target.value)}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      outline: 'none',
                      fontSize: '0.875rem',
                      color: '#191C21',
                      fontWeight: 500
                    }}
                  />
                </div>

                {/* Search CTA Button */}
                <button 
                  type="submit"
                  style={{
                    backgroundColor: '#FB7800',
                    color: '#FFFFFF',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    padding: '0.75rem 1.75rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    boxShadow: '0 4px 12px rgba(251, 120, 0, 0.25)',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease'
                  }}
                >
                  Search
                </button>
              </form>

              {/* Trust Indicators */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5rem',
                fontSize: '0.875rem',
                color: '#424751',
                fontWeight: 500
              }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <BadgeCheck size={18} color="#00582A" />
                  <span>Verified Workers</span>
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldCheck size={18} color="#00582A" />
                  <span>Secure Payments</span>
                </span>
              </div>

            </div>

            {/* Right Hero Visual Card & Badges */}
            <div style={{ flex: 1, position: 'relative', width: '100%', maxWidth: '520px' }} className="hero-image-wrapper">
              <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1/1',
                borderRadius: '1rem',
                overflow: 'hidden',
                boxShadow: '0 12px 32px rgba(0, 74, 153, 0.12)'
              }}>
                <img 
                  src={STITCH_HERO_WORKER_GROUP_IMAGE} 
                  alt="KaamSetu Verified Service Workers" 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }} 
                />

                {/* Floating Glass Badge 1: Top Rated */}
                <div style={{
                  position: 'absolute',
                  top: '2rem',
                  left: '-0.75rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  border: '1px solid rgba(226, 232, 240, 0.6)'
                }} className="floating-badge-1">
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 88, 42, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Star size={20} color="#00582A" fill="#00582A" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#424751', fontWeight: 600, margin: 0 }}>Top Rated</p>
                    <p style={{ fontSize: '0.875rem', color: '#191C21', fontWeight: 700, margin: 0 }}>4.9/5 Average</p>
                  </div>
                </div>

                {/* Floating Glass Badge 2: Fast Response */}
                <div style={{
                  position: 'absolute',
                  bottom: '3rem',
                  right: '-0.75rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  padding: '0.75rem 1rem',
                  borderRadius: '0.75rem',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  border: '1px solid rgba(226, 232, 240, 0.6)'
                }} className="floating-badge-2">
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(251, 120, 0, 0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>
                    <Zap size={20} color="#FB7800" fill="#FB7800" />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.75rem', color: '#424751', fontWeight: 600, margin: 0 }}>Fast Response</p>
                    <p style={{ fontSize: '0.875rem', color: '#191C21', fontWeight: 700, margin: 0 }}>Under 30 mins</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Category Services Quick Grid */}
      <section style={{ padding: '4rem 0', backgroundColor: '#FFFFFF', borderTop: '1px solid #E2E2E9' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span style={{ color: '#FB7800', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.85rem' }}>Popular Services</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, color: '#00346F', marginTop: '0.25rem' }}>Explore Services by Category</h2>
            </div>
            <button 
              onClick={() => setCurrentView('find-services')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#00346F', fontWeight: 700, fontSize: '0.95rem' }}
            >
              <span>View All Services</span>
              <ChevronRight size={18} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {categories.map((cat) => {
              const IconComp = cat.icon;
              return (
                <div 
                  key={cat.id} 
                  onClick={() => setCurrentView('nearby')}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '1rem',
                    backgroundColor: '#F9F9FF',
                    border: '1px solid #E2E2E9',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                  className="category-card"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '12px',
                      backgroundColor: `${cat.color}15`,
                      color: cat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={26} />
                    </div>
                    <span style={{ backgroundColor: '#EDEDF5', color: '#424751', fontSize: '0.72rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: '9999px' }}>
                      {cat.tag}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.25rem', color: '#191C21' }}>{cat.name}</h3>
                  <div style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.25rem' }}>
                    {cat.prosCount} Verified Pros
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #E2E2E9', paddingTop: '0.75rem' }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: '#64748B' }}>Starting from</span>
                      <div style={{ fontWeight: 700, color: '#00346F', fontSize: '1rem' }}>{cat.rate}</div>
                    </div>
                    <span style={{ color: '#00346F', fontWeight: 700, fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                      Book <ChevronRight size={16} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Embedded Responsive CSS Styles */}
      <style>{`
        @media (max-width: 1024px) {
          .hero-flex-layout {
            flex-direction: column !important;
            text-align: center !important;
          }
          .hero-text-content {
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          .smart-search-box {
            flex-direction: column !important;
            width: 100% !important;
          }
          .location-input-field {
            width: 100% !important;
          }
          .floating-badge-1 {
            left: 0.5rem !important;
            top: 1rem !important;
          }
          .floating-badge-2 {
            right: 0.5rem !important;
            bottom: 1rem !important;
          }
        }
        @media (max-width: 640px) {
          .hidden-mobile { display: none; }
          .category-card { padding: 1.25rem !important; }
        }
      `}</style>

    </div>
  );
}
