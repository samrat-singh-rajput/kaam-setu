import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ currentView, setCurrentView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const STITCH_LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCCZJ3RqMTkYGWO3mn8WTMNUKR7GKs6FibZPT2V0kZ8BD-0Hsn3EvPatvhYnAWjYLNISPTdPxzovinA9_CqS91WckkmqBoYcC51vX4cUL7Z2Y1h5_OdefTqrsBCYxxF3E2C-mzF4wCzmDLCndflAJZYZFLFjaUwk_zahO4ON6_-_SJ466rrXVSYqRjS5XXb5uJdLh5BQnplQPaQUTeDDu0k8fqeMU7BV-UxSHUJtrr-GYx5sGtGwUIN7NSXuoE5Q5o0ug";

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, width: '100%', backgroundColor: '#f9f9ff', borderBottom: '1px solid #e2e2e9', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1200px',
        height: '80px',
        margin: '0 auto',
        padding: '0 48px'
      }} className="header-container">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentView('landing')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}
        >
          <img 
            src={STITCH_LOGO_URL} 
            alt="KaamSetu Logo" 
            style={{ width: '40px', height: '40px', objectFit: 'contain', borderRadius: '50%', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }} 
          />
          <span style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '1.5rem',
            fontWeight: 800,
            color: '#00346f',
            letterSpacing: '-0.02em'
          }}>
            KaamSetu
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav-links">
          <button 
            onClick={() => setCurrentView('landing')}
            style={{
              color: currentView === 'landing' ? '#00346f' : '#424751',
              fontWeight: currentView === 'landing' ? 700 : 600,
              fontSize: '0.875rem',
              borderBottom: currentView === 'landing' ? '2px solid #00346f' : '2px solid transparent',
              paddingBottom: '0.25rem',
              transition: 'all 0.2s ease'
            }}
          >
            Home
          </button>
          <button 
            onClick={() => setCurrentView('find-services')}
            style={{
              color: currentView === 'find-services' ? '#00346f' : '#424751',
              fontWeight: currentView === 'find-services' ? 700 : 500,
              fontSize: '0.875rem',
              borderBottom: currentView === 'find-services' ? '2px solid #00346f' : '2px solid transparent',
              paddingBottom: '0.25rem',
              transition: 'all 0.2s ease'
            }}
          >
            Find Services
          </button>
          <button 
            onClick={() => setCurrentView('nearby')}
            style={{
              color: currentView === 'nearby' ? '#00346f' : '#424751',
              fontWeight: currentView === 'nearby' ? 700 : 500,
              fontSize: '0.875rem',
              borderBottom: currentView === 'nearby' ? '2px solid #00346f' : '2px solid transparent',
              paddingBottom: '0.25rem',
              transition: 'all 0.2s ease'
            }}
          >
            Post a Job
          </button>
          <button 
            onClick={() => setCurrentView('find-services')}
            style={{
              color: '#424751',
              fontWeight: 500,
              fontSize: '0.875rem',
              borderBottom: '2px solid transparent',
              paddingBottom: '0.25rem',
              transition: 'all 0.2s ease'
            }}
          >
            How It Works
          </button>
        </nav>

        {/* Desktop Header Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }} className="desktop-nav-actions">
          <button 
            onClick={() => setCurrentView('worker-dashboard')}
            style={{
              color: '#424751',
              fontWeight: 600,
              fontSize: '0.875rem',
              transition: 'color 0.2s ease'
            }}
            className="become-worker-btn"
          >
            Become a Worker
          </button>

          <button 
            onClick={() => setCurrentView('user-dashboard')}
            style={{
              color: '#00346f',
              fontWeight: 600,
              fontSize: '0.875rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              transition: 'background 0.2s ease'
            }}
            className="login-btn"
          >
            Login/Sign Up
          </button>

          <button 
            onClick={() => setCurrentView('nearby')}
            style={{
              backgroundColor: '#00346f',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '0.875rem',
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              boxShadow: '0 8px 24px rgba(0, 74, 153, 0.06)',
              transition: 'all 0.2s ease'
            }}
          >
            Find a Worker
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{ display: 'none', color: '#00346f' }}
          className="mobile-menu-toggle"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e2e9',
          padding: '1rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }} className="mobile-dropdown">
          <button onClick={() => { setCurrentView('landing'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 600, color: '#00346f' }}>Home</button>
          <button onClick={() => { setCurrentView('find-services'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 500, color: '#424751' }}>Find Services</button>
          <button onClick={() => { setCurrentView('nearby'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 500, color: '#424751' }}>Post a Job</button>
          <button onClick={() => { setCurrentView('find-services'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 500, color: '#424751' }}>How It Works</button>
          <hr style={{ borderColor: '#e2e2e9', margin: '0.5rem 0' }} />
          <button onClick={() => { setCurrentView('worker-dashboard'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 600, color: '#424751' }}>Become a Worker</button>
          <button onClick={() => { setCurrentView('user-dashboard'); setMobileMenuOpen(false); }} style={{ textAlign: 'left', fontWeight: 600, color: '#00346f' }}>Login/Sign Up</button>
          <button onClick={() => { setCurrentView('nearby'); setMobileMenuOpen(false); }} style={{ backgroundColor: '#00346f', color: '#ffffff', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 600, textAlign: 'center' }}>Find a Worker</button>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .become-worker-btn { display: none !important; }
        }
        @media (max-width: 768px) {
          .header-container { padding: 0 16px !important; }
          .desktop-nav-links, .desktop-nav-actions { display: none !important; }
          .mobile-menu-toggle { display: block !important; }
        }
      `}</style>
    </header>
  );
}
