import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  AlertCircle, 
  MapPin, 
  CheckCircle2, 
  XCircle, 
  Search, 
  FileText, 
  Zap, 
  SlidersHorizontal,
  ChevronRight
} from 'lucide-react';

export default function AdminCommandCenterView({ setCurrentView, setSelectedApplicant }) {
  const pendingApplicants = [
    {
      id: 'APP-901',
      name: 'Rajesh Verma',
      trade: 'Plumber & Pipe Specialist',
      location: 'Sector 18, Gurgaon',
      appliedDate: 'Today, 10:30 AM',
      documents: ['Aadhaar Card (Front/Back)', 'ITI Plumber Certificate', 'Police Clearance', 'Selfie Match'],
      status: 'Pending Audit',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
    },
    {
      id: 'APP-894',
      name: 'Manoj Kumar',
      trade: 'Master Electrician',
      location: 'Connaught Place, Delhi',
      appliedDate: 'Yesterday',
      documents: ['Aadhaar Card', 'Electrical License', 'Selfie Match'],
      status: 'Pending Audit',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <span className="badge" style={{ background: '#0B4F9C', color: '#fff' }}>
                ADMIN COMMAND CENTER
              </span>
              <span style={{ fontSize: '0.85rem', color: '#64748B' }}>System Status: 🟢 All Services Operational</span>
            </div>
            <h1 style={{ fontSize: '2.2rem', color: '#0F172A' }}>Platform Operations & Dispatch HQ</h1>
          </div>

          <button 
            onClick={() => setCurrentView('worker-verification')}
            className="btn btn-accent btn-sm"
          >
            Go to Verification Audit (42 Pending)
          </button>
        </div>

        {/* High Level KPI Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>GROSS MERCHANDISE VALUE (GMV)</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', margin: '0.3rem 0' }}>₹18.4 Lakhs</div>
            <span style={{ fontSize: '0.82rem', color: '#10B981', fontWeight: 700 }}>+24% vs last month</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>TOTAL ACTIVE WORKERS</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0B4F9C', margin: '0.3rem 0' }}>12,450</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>Across 8 Metro Cities</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>DAILY COMPLETED BOOKINGS</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#10B981', margin: '0.3rem 0' }}>3,280</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>Avg 14.2 min arrival time</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>PENDING VERIFICATIONS</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FF6B00', margin: '0.3rem 0' }}>42</div>
            <span style={{ fontSize: '0.82rem', color: '#D97706', fontWeight: 700 }}>Aadhaar & Police KYC Audit</span>
          </div>
        </div>

        {/* Verification Queue Section */}
        <div style={{ background: '#ffffff', borderRadius: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', padding: '1.8rem', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.4rem', color: '#0F172A' }}>Worker Onboarding Verification Audit Queue</h2>
              <p style={{ fontSize: '0.88rem', color: '#64748B' }}>Audit Aadhaar scans, ITI skill certificates, and background checks before granting verified pro badge.</p>
            </div>
            <span className="badge badge-warning">42 Waiting for Approval</span>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#64748B', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.5rem' }}>Applicant Name & Trade</th>
                <th style={{ padding: '1rem' }}>Location</th>
                <th style={{ padding: '1rem' }}>Submitted Documents</th>
                <th style={{ padding: '1rem' }}>Audit Status</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pendingApplicants.map((app) => (
                <tr key={app.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '1.2rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      <img src={app.image} alt={app.name} style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }} />
                      <div>
                        <strong style={{ fontSize: '0.95rem', color: '#0F172A', display: 'block' }}>{app.name}</strong>
                        <span style={{ fontSize: '0.82rem', color: '#0B4F9C' }}>{app.trade}</span>
                      </div>
                    </div>
                  </td>

                  <td style={{ padding: '1.2rem', fontSize: '0.88rem', color: '#475569' }}>
                    {app.location}
                  </td>

                  <td style={{ padding: '1.2rem' }}>
                    <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                      {app.documents.map((doc, i) => (
                        <span key={i} style={{ background: '#F1F5F9', color: '#334155', fontSize: '0.72rem', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
                          ✓ {doc}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td style={{ padding: '1.2rem' }}>
                    <span className="badge badge-warning">{app.status}</span>
                  </td>

                  <td style={{ padding: '1.2rem 1.5rem', textAlign: 'right' }}>
                    <button 
                      onClick={() => {
                        if (setSelectedApplicant) setSelectedApplicant(app);
                        setCurrentView('worker-verification');
                      }}
                      className="btn btn-primary btn-sm"
                    >
                      Audit Documents & Verify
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
