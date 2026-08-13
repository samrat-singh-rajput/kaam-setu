import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  FileText, 
  ArrowLeft, 
  Eye, 
  AlertTriangle,
  UserCheck,
  Award
} from 'lucide-react';

export default function WorkerVerificationView({ setCurrentView, selectedApplicant }) {
  const [auditDecision, setAuditDecision] = useState(null);

  const applicant = selectedApplicant || {
    id: 'APP-901',
    name: 'Rajesh Verma',
    trade: 'Plumber & Pipe Specialist',
    location: 'Sector 18, Gurgaon',
    appliedDate: 'Today, 10:30 AM',
    phone: '+91 98111 22233',
    aadhaarNumber: 'XXXX-XXXX-8921',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80'
  };

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div className="container" style={{ maxWidth: '950px', margin: '0 auto' }}>
        
        {/* Navigation Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <button 
              onClick={() => setCurrentView('admin-dashboard')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}
            >
              <ArrowLeft size={18} />
              <span>Back to Admin Command Center</span>
            </button>
            <h1 style={{ fontSize: '2rem', color: '#0F172A' }}>Worker KYC & Verification Audit Portal</h1>
          </div>

          <span className="badge badge-warning">Audit ID #{applicant.id}</span>
        </div>

        {/* Applicant Overview Summary Card */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.8rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <img src={applicant.image} alt={applicant.name} style={{ width: '80px', height: '80px', borderRadius: '20px', objectFit: 'cover' }} />
            <div>
              <h2 style={{ fontSize: '1.5rem', color: '#0F172A', marginBottom: '0.1rem' }}>{applicant.name}</h2>
              <div style={{ color: 'var(--primary-blue)', fontSize: '1rem', fontWeight: 700, marginBottom: '0.4rem' }}>{applicant.trade}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748B' }}>Location: {applicant.location} • Phone: {applicant.phone}</div>
            </div>
          </div>

          <div style={{ background: '#F8FAFC', padding: '1rem 1.25rem', borderRadius: '14px', border: '1px solid #E2E8F0', textAlign: 'right' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', display: 'block', fontWeight: 700 }}>AI OCR IDENTITY MATCH</span>
            <strong style={{ fontSize: '1.4rem', color: '#10B981' }}>99.2% Match</strong>
          </div>
        </div>

        {/* Submitted Documents Inspection Grid */}
        <h3 style={{ fontSize: '1.3rem', marginBottom: '1.2rem', color: '#0F172A' }}>Submitted Verification Documents</h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          
          {/* Card 1: Aadhaar Card */}
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <strong style={{ fontSize: '1rem', color: '#0F172A' }}>1. Aadhaar Card (Govt ID)</strong>
              <span className="badge badge-verified">Verified Match</span>
            </div>
            <div style={{ background: '#F1F5F9', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', color: '#64748B', fontSize: '0.88rem', marginBottom: '1rem' }}>
              📄 Aadhaar Front & Back Scan<br />
              <strong>{applicant.aadhaarNumber}</strong>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>
              ✓ UIDAI Database Verification PASSED
            </div>
          </div>

          {/* Card 2: ITI Trade Certificate */}
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <strong style={{ fontSize: '1rem', color: '#0F172A' }}>2. ITI Skill Certificate</strong>
              <span className="badge badge-verified">Valid Trade Cert</span>
            </div>
            <div style={{ background: '#F1F5F9', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', color: '#64748B', fontSize: '0.88rem', marginBottom: '1rem' }}>
              🎓 Govt Vocational ITI Certificate<br />
              <strong>Grade A Plumber License</strong>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>
              ✓ NCVT Portal Verification PASSED
            </div>
          </div>

          {/* Card 3: Police Background Check */}
          <div style={{ background: '#ffffff', borderRadius: '18px', padding: '1.5rem', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <strong style={{ fontSize: '1rem', color: '#0F172A' }}>3. Police Clearance Report</strong>
              <span className="badge badge-verified">Clean Record</span>
            </div>
            <div style={{ background: '#F1F5F9', borderRadius: '12px', padding: '1.5rem', textAlign: 'center', color: '#64748B', fontSize: '0.88rem', marginBottom: '1rem' }}>
              👮 Police Clearance Cert #POL-8912<br />
              <strong>Zero Criminal Records</strong>
            </div>
            <div style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>
              ✓ Haryana State Police Clearance Verified
            </div>
          </div>

        </div>

        {/* Admin Decision Bar */}
        <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.8rem', border: '2px solid var(--primary-blue)', boxShadow: 'var(--shadow-lg)' }}>
          <h4 style={{ fontSize: '1.15rem', color: '#0F172A', marginBottom: '1rem' }}>Admin Decision Action</h4>

          {auditDecision ? (
            <div style={{ padding: '1.25rem', borderRadius: '12px', background: auditDecision === 'approved' ? '#ECFDF5' : '#FEF2F2', color: auditDecision === 'approved' ? '#047857' : '#991B1B', fontWeight: 700, textAlign: 'center' }}>
              {auditDecision === 'approved' ? '✅ Worker Application Approved! KaamSetu Verified Pro Badge Granted.' : '❌ Application Rejected or Sent for Document Re-upload.'}
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button 
                onClick={() => {
                  setAuditDecision('approved');
                  alert(`Approved ${applicant.name}! KaamSetu Verified Pro badge active on live platform.`);
                }}
                className="btn btn-accent btn-lg"
                style={{ flex: 2, background: 'linear-gradient(135deg, #10B981, #059669)' }}
              >
                <CheckCircle2 size={20} />
                <span>APPROVE & GRANT KAAMSETU VERIFIED BADGE</span>
              </button>

              <button 
                onClick={() => {
                  setAuditDecision('reupload');
                  alert('Notification sent to worker to re-upload clear photo of document.');
                }}
                className="btn btn-secondary btn-lg"
                style={{ flex: 1 }}
              >
                Request Re-upload
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
