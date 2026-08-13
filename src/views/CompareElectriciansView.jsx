import React from 'react';
import { 
  Star, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Check, 
  X, 
  Zap, 
  ArrowLeft,
  Award
} from 'lucide-react';

export default function CompareElectriciansView({ setCurrentView, setSelectedWorker }) {
  const pros = [
    {
      id: 'ramesh-kumar',
      name: 'Ramesh Kumar',
      role: 'Master Senior Electrician',
      rating: 4.9,
      reviews: 184,
      jobs: 450,
      exp: '8+ Years',
      rate: '₹299/hr',
      distance: '0.8 km',
      eta: '12 mins',
      aadhaar: true,
      police: true,
      itiCert: true,
      warranty: '30-Day Free Rework',
      specialty: 'MCB Tripping, DB Box, 3-Phase Wiring',
      image: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'suresh-sharma',
      name: 'Suresh Sharma',
      role: 'Technician & Electrician',
      rating: 4.8,
      reviews: 142,
      jobs: 380,
      exp: '6+ Years',
      rate: '₹279/hr',
      distance: '1.4 km',
      eta: '18 mins',
      aadhaar: true,
      police: true,
      itiCert: false,
      warranty: '15-Day Warranty',
      specialty: 'Ceiling Fans, Switches, Inverter',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'amit-verma',
      name: 'Amit Verma',
      role: 'Residential Electrician',
      rating: 4.7,
      reviews: 96,
      jobs: 210,
      exp: '4+ Years',
      rate: '₹249/hr',
      distance: '2.1 km',
      eta: '22 mins',
      aadhaar: true,
      police: false,
      itiCert: true,
      warranty: '7-Day Warranty',
      specialty: 'Light Fixtures, Small Repairs',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2rem 0 5rem 0' }}>
      <div className="container">
        
        {/* Header Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <button 
              onClick={() => setCurrentView('nearby')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem' }}
            >
              <ArrowLeft size={18} />
              <span>Back to Nearby Pros</span>
            </button>
            <h1 style={{ fontSize: '2.2rem', color: '#0F172A' }}>Side-by-Side Pro Comparison</h1>
            <p style={{ color: '#64748B', fontSize: '0.95rem' }}>Compare ratings, rate cards, verification badges, and warranties to select the best match.</p>
          </div>

          <span className="badge badge-verified" style={{ fontSize: '0.85rem' }}>
            <Zap size={16} /> 3 Active Pros Available
          </span>
        </div>

        {/* Matrix Comparison Table */}
        <div style={{ background: '#ffffff', borderRadius: '24px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-light)', overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '750px' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '2px solid #E2E8F0' }}>
                <th style={{ padding: '1.5rem', width: '22%', fontSize: '1rem', color: '#334155' }}>Feature / Metric</th>
                {pros.map((p) => (
                  <th key={p.id} style={{ padding: '1.5rem', width: '26%', textAlign: 'center' }}>
                    <img src={p.image} alt={p.name} style={{ width: '70px', height: '70px', borderRadius: '16px', objectFit: 'cover', margin: '0 auto 0.6rem auto' }} />
                    <h3 style={{ fontSize: '1.15rem', color: '#0F172A', marginBottom: '0.1rem' }}>{p.name}</h3>
                    <div style={{ fontSize: '0.82rem', color: 'var(--primary-blue)', fontWeight: 600, marginBottom: '0.8rem' }}>{p.role}</div>
                    
                    <button 
                      onClick={() => {
                        if (setSelectedWorker) setSelectedWorker(p);
                        setCurrentView('booking-flow');
                      }}
                      className="btn btn-accent btn-sm"
                      style={{ width: '100%' }}
                    >
                      Book {p.rate}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {/* Row 1: Hourly Rate */}
              <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Upfront Hourly Rate</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center', fontSize: '1.2rem', fontWeight: 800, color: '#0F172A' }}>
                    {p.rate}
                  </td>
                ))}
              </tr>

              {/* Row 2: Customer Rating */}
              <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Rating & Reviews</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center' }}>
                    <span className="rating-pill" style={{ display: 'inline-flex' }}>
                      <Star size={14} fill="#D97706" /> {p.rating} ({p.reviews} reviews)
                    </span>
                  </td>
                ))}
              </tr>

              {/* Row 3: Distance & ETA */}
              <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Distance & ETA</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center' }}>
                    <div style={{ fontWeight: 700, color: '#10B981', fontSize: '0.95rem' }}>{p.eta}</div>
                    <div style={{ fontSize: '0.8rem', color: '#64748B' }}>({p.distance} away)</div>
                  </td>
                ))}
              </tr>

              {/* Row 4: Total Completed Jobs */}
              <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Completed Jobs</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center', fontWeight: 700, color: '#0F172A' }}>
                    {p.jobs}+ Jobs
                  </td>
                ))}
              </tr>

              {/* Row 5: Govt Aadhaar Verification */}
              <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Aadhaar KYC Verified</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center' }}>
                    {p.aadhaar ? <Check size={22} color="#10B981" style={{ margin: '0 auto' }} /> : <X size={22} color="#EF4444" style={{ margin: '0 auto' }} />}
                  </td>
                ))}
              </tr>

              {/* Row 6: Police Background Check */}
              <tr style={{ borderBottom: '1px solid #E2E8F0', background: '#F8FAFC' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Police Clearance</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center' }}>
                    {p.police ? <Check size={22} color="#10B981" style={{ margin: '0 auto' }} /> : <X size={22} color="#94A3B8" style={{ margin: '0 auto' }} />}
                  </td>
                ))}
              </tr>

              {/* Row 7: Post-Service Warranty */}
              <tr style={{ borderBottom: '1px solid #E2E8F0' }}>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Post-Service Warranty</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center' }}>
                    <span className="badge badge-verified">{p.warranty}</span>
                  </td>
                ))}
              </tr>

              {/* Row 8: Key Specialty */}
              <tr>
                <td style={{ padding: '1.2rem 1.5rem', fontWeight: 700, color: '#334155' }}>Key Specialty</td>
                {pros.map((p) => (
                  <td key={p.id} style={{ padding: '1.2rem', textAlign: 'center', fontSize: '0.85rem', color: '#475569' }}>
                    {p.specialty}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
