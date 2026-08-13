import React from 'react';
import { 
  Zap, 
  ShieldCheck, 
  Star, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Layers, 
  Sparkles, 
  ArrowRight,
  Award
} from 'lucide-react';

export default function DesignSystemView() {
  const colors = [
    { name: 'Primary Deep Blue', hex: '#0B4F9C', role: 'Main Brand, Headers & Trust Elements' },
    { name: 'Accent Warm Saffron', hex: '#FF6B00', role: 'CTAs, Highlights & Primary Buttons' },
    { name: 'Trust Emerald Green', hex: '#10B981', role: 'Verified Badges & Status Indicators' },
    { name: 'Warning Yellow', hex: '#F59E0B', role: 'Star Ratings & Pending States' },
    { name: 'Slate Dark (Text)', hex: '#0F172A', role: 'Headings & Body Typography' },
    { name: 'Surface Neutral Light', hex: '#F8FAFC', role: 'Page Backgrounds & App Panels' }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '3rem 0 6rem 0' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ marginBottom: '3rem', borderBottom: '2px solid #E2E8F0', paddingBottom: '1.5rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
            OFFICIAL STITCH DESIGN SYSTEM
          </span>
          <h1 style={{ fontSize: '2.5rem', color: '#0F172A' }}>KaamSetu UI/UX Design System Guide</h1>
          <p style={{ color: '#64748B', fontSize: '1.05rem' }}>
            Tokens, color palettes, typography scales, buttons, badges, and reusable interface components.
          </p>
        </div>

        {/* 1. Color Palette Tokens */}
        <section style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={22} color="#FF6B00" />
            <span>1. Brand Color System</span>
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {colors.map((c) => (
              <div key={c.hex} style={{ background: '#ffffff', borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ height: '100px', background: c.hex }} />
                <div style={{ padding: '1rem' }}>
                  <strong style={{ fontSize: '1rem', color: '#0F172A', display: 'block' }}>{c.name}</strong>
                  <code style={{ fontSize: '0.85rem', color: '#0B4F9C', fontWeight: 700 }}>{c.hex}</code>
                  <p style={{ fontSize: '0.78rem', color: '#64748B', marginTop: '0.4rem' }}>{c.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Typography Scale */}
        <section style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>2. Typography Scales (Outfit & Plus Jakarta Sans)</h2>
          
          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '2rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700 }}>DISPLAY HEADLINE 1 (3.6rem / 58px)</span>
              <h1 style={{ fontSize: '2.5rem', color: '#0F172A', marginTop: '0.2rem' }}>Har Kaam Ka Sahi Insaan</h1>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700 }}>SECTION HEADLINE 2 (2.2rem / 35px)</span>
              <h2 style={{ fontSize: '1.8rem', color: '#0F172A', marginTop: '0.2rem' }}>Explore Services by Category</h2>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700 }}>CARD TITLE 3 (1.3rem / 20px)</span>
              <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginTop: '0.2rem' }}>Ramesh Kumar (Master Electrician)</h3>
            </div>

            <div>
              <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 700 }}>BODY TEXT (1rem / 16px)</span>
              <p style={{ fontSize: '1rem', color: '#475569', marginTop: '0.2rem' }}>
                KaamSetu connects households and businesses across India with verified, skilled local service professionals.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Button Variants */}
        <section style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>3. Button Components</h2>
          
          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '2rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button className="btn btn-primary btn-lg">Primary Blue Button</button>
            <button className="btn btn-accent btn-lg">Accent Saffron CTA</button>
            <button className="btn btn-secondary btn-lg">Secondary Neutral</button>
            <button className="btn btn-outline btn-lg">Outline Variant</button>
            <button className="btn btn-accent btn-sm">Small CTA</button>
          </div>
        </section>

        {/* 4. Badges & Pills */}
        <section style={{ marginBottom: '3.5rem' }}>
          <h2 style={{ fontSize: '1.6rem', marginBottom: '1.5rem' }}>4. Badges & Status Indicators</h2>
          
          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '2rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="badge badge-verified"><ShieldCheck size={14} /> Aadhaar & Police Verified</span>
            <span className="badge badge-primary">Master Electrician</span>
            <span className="badge badge-orange">⚡ 15 Min Arrival</span>
            <span className="badge badge-warning">Pending KYC Audit</span>
            <span className="rating-pill"><Star size={14} fill="#D97706" /> 4.9 ★ Rating</span>
          </div>
        </section>

      </div>
    </div>
  );
}
