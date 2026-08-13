import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  ArrowUpRight, 
  CheckCircle2, 
  Calendar, 
  Download, 
  ShieldCheck, 
  Award,
  ArrowLeft,
  Briefcase
} from 'lucide-react';

export default function WorkerEarningsView({ setCurrentView }) {
  const [selectedPeriod, setSelectedPeriod] = useState('this-week');

  const earningsLedger = [
    { id: 'JOB-9812', date: 'Today, 2:15 PM', customer: 'Anuj Singh', service: 'Switchboard Repair', gross: '₹299', fee: '₹15', tip: '₹50', net: '₹334', status: 'Completed' },
    { id: 'JOB-9740', date: 'Today, 11:30 AM', customer: 'Deepak Saxena', service: 'Ceiling Fan Installation', gross: '₹199', fee: '₹10', tip: '₹0', net: '₹189', status: 'Completed' },
    { id: 'JOB-9621', date: 'Yesterday, 5:45 PM', customer: 'Sita Ram', service: 'MCB Breaker Replacement', gross: '₹399', fee: '₹20', tip: '₹100', net: '₹479', status: 'Transferred' },
    { id: 'JOB-9510', date: '10 Aug 2026', customer: 'Rohan Mehta', service: 'Complete 2-Room Wiring', gross: '₹1,598', fee: '₹80', tip: '₹200', net: '₹1,718', status: 'Transferred' }
  ];

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        
        {/* Navigation Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <button 
              onClick={() => setCurrentView('worker-dashboard')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--primary-blue)', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.4rem' }}
            >
              <ArrowLeft size={18} />
              <span>Back to Worker Dashboard</span>
            </button>
            <h1 style={{ fontSize: '2.2rem', color: '#0F172A' }}>Worker Financial & Earnings Detail</h1>
            <p style={{ color: '#64748B', fontSize: '0.95rem' }}>Transparent payout ledger with 5% flat platform commission & instant UPI transfers.</p>
          </div>

          <div style={{ display: 'flex', gap: '0.8rem' }}>
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              style={{ padding: '0.6rem 1rem', borderRadius: '12px', border: '1px solid #CBD5E1', outline: 'none', fontWeight: 700, fontSize: '0.9rem' }}
            >
              <option value="this-week">This Week (07 Aug - 13 Aug)</option>
              <option value="last-week">Last Week</option>
              <option value="this-month">This Month (Aug 2026)</option>
            </select>
          </div>
        </div>

        {/* Financial Summary Cards Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #0B4F9C, #1E40AF)', color: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-lg)' }}>
            <span style={{ fontSize: '0.78rem', color: '#93C5FD', fontWeight: 700, textTransform: 'uppercase' }}>NET TAKE-HOME EARNINGS</span>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, margin: '0.3rem 0', color: '#ffffff' }}>₹18,728</div>
            <span style={{ fontSize: '0.82rem', color: '#A7F3D0', fontWeight: 700 }}>+18% vs last week</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>GROSS JOB VALUE</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0F172A', margin: '0.3rem 0' }}>₹18,450</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>From 38 Completed Jobs</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>PLATFORM COMMISSION (5%)</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#EF4444', margin: '0.3rem 0' }}>-₹922</div>
            <span style={{ fontSize: '0.82rem', color: '#059669', fontWeight: 600 }}>Lowest Fee in India</span>
          </div>

          <div style={{ background: '#ffffff', borderRadius: '20px', padding: '1.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 700, textTransform: 'uppercase' }}>TIPS & BONUSES</span>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#FF6B00', margin: '0.3rem 0' }}>+₹1,200</div>
            <span style={{ fontSize: '0.82rem', color: '#64748B' }}>100% Tips Passed to Pro</span>
          </div>
        </div>

        {/* Bank Payout Banner */}
        <div style={{ background: '#ECFDF5', border: '1.5px solid #6EE7B7', borderRadius: '20px', padding: '1.5rem', marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#10B981', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={26} />
            </div>
            <div>
              <strong style={{ fontSize: '1.15rem', color: '#047857', display: 'block' }}>Direct Bank Account Linked</strong>
              <span style={{ fontSize: '0.88rem', color: '#065F46' }}>HDFC Bank A/c ****4920 • Instant Daily Auto-Settlement at 11:59 PM</span>
            </div>
          </div>

          <button 
            onClick={() => alert('Initiated instant manual cashout of ₹334 to HDFC Bank A/c ****4920!')}
            className="btn btn-accent btn-sm"
          >
            Cashout Balance Now
          </button>
        </div>

        {/* Job Earnings Ledger Table */}
        <div style={{ background: '#ffffff', borderRadius: '20px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>Job-by-Job Earnings Ledger</h3>
            <button 
              onClick={() => alert('Downloading CSV Statement')}
              className="btn btn-secondary btn-sm"
            >
              <Download size={14} /> Download Statement
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E2E8F0', color: '#64748B', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '1rem 1.5rem' }}>Job ID & Date</th>
                <th style={{ padding: '1rem' }}>Customer & Service</th>
                <th style={{ padding: '1rem' }}>Gross Pay</th>
                <th style={{ padding: '1rem' }}>KaamSetu 5%</th>
                <th style={{ padding: '1rem' }}>Customer Tip</th>
                <th style={{ padding: '1rem 1.5rem', textAlign: 'right' }}>Net Worker Payout</th>
              </tr>
            </thead>
            <tbody>
              {earningsLedger.map((row) => (
                <tr key={row.id} style={{ borderBottom: '1px solid #F1F5F9' }}>
                  <td style={{ padding: '1.2rem 1.5rem' }}>
                    <strong style={{ display: 'block', color: '#0F172A', fontSize: '0.9rem' }}>{row.id}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#64748B' }}>{row.date}</span>
                  </td>

                  <td style={{ padding: '1.2rem' }}>
                    <strong style={{ display: 'block', color: '#0F172A', fontSize: '0.9rem' }}>{row.service}</strong>
                    <span style={{ fontSize: '0.8rem', color: '#0B4F9C' }}>{row.customer}</span>
                  </td>

                  <td style={{ padding: '1.2rem', fontWeight: 700, color: '#0F172A' }}>
                    {row.gross}
                  </td>

                  <td style={{ padding: '1.2rem', color: '#EF4444', fontWeight: 600 }}>
                    -{row.fee}
                  </td>

                  <td style={{ padding: '1.2rem', color: '#FF6B00', fontWeight: 700 }}>
                    +{row.tip}
                  </td>

                  <td style={{ padding: '1.2rem 1.5rem', textAlign: 'right' }}>
                    <strong style={{ fontSize: '1.1rem', color: '#059669' }}>{row.net}</strong>
                    <span style={{ display: 'block', fontSize: '0.72rem', color: '#94A3B8' }}>{row.status}</span>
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
