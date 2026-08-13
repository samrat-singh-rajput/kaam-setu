import React from 'react';

export default function Footer({ setCurrentView }) {
  return (
    <footer style={{ backgroundColor: '#2e3036', width: '100%', marginTop: '32px' }}>
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '3rem 48px',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        gap: '2rem',
        flexWrap: 'wrap'
      }} className="footer-container">
        
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.75rem' }}>
          <span 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{
              fontFamily: 'Plus Jakarta Sans, sans-serif',
              fontSize: '1.25rem',
              fontWeight: 700,
              color: '#f0f0f8',
              cursor: 'pointer'
            }}
          >
            KaamSetu
          </span>
          <p style={{
            fontFamily: 'Plus Jakarta Sans, sans-serif',
            fontSize: '0.75rem',
            color: '#e2e2e9'
          }}>
            © 2024 KaamSetu. Bridging Skills and Needs.
          </p>
        </div>

        {/* Right Navigation Links */}
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', alignItems: 'center' }}>
          <button 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{ color: '#e2e2e9', fontSize: '1rem', transition: 'color 0.2s ease', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#ffb68b'}
            onMouseOut={(e) => e.currentTarget.style.color = '#e2e2e9'}
          >
            About Us
          </button>
          <button 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{ color: '#e2e2e9', fontSize: '1rem', transition: 'color 0.2s ease', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#ffb68b'}
            onMouseOut={(e) => e.currentTarget.style.color = '#e2e2e9'}
          >
            Privacy Policy
          </button>
          <button 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{ color: '#e2e2e9', fontSize: '1rem', transition: 'color 0.2s ease', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#ffb68b'}
            onMouseOut={(e) => e.currentTarget.style.color = '#e2e2e9'}
          >
            Terms of Service
          </button>
          <button 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{ color: '#e2e2e9', fontSize: '1rem', transition: 'color 0.2s ease', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#ffb68b'}
            onMouseOut={(e) => e.currentTarget.style.color = '#e2e2e9'}
          >
            Help Center
          </button>
          <button 
            onClick={() => setCurrentView && setCurrentView('landing')}
            style={{ color: '#e2e2e9', fontSize: '1rem', transition: 'color 0.2s ease', background: 'none', border: 'none', cursor: 'pointer' }}
            onMouseOver={(e) => e.currentTarget.style.color = '#ffb68b'}
            onMouseOut={(e) => e.currentTarget.style.color = '#e2e2e9'}
          >
            Contact Us
          </button>
        </nav>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-container {
            padding: 2rem 16px !important;
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
        }
      `}</style>
    </footer>
  );
}
