import React, { useState } from 'react';
import { 
  Search, 
  Zap, 
  Wrench, 
  Hammer, 
  Wind, 
  Paintbrush, 
  Home, 
  Sparkles, 
  Tv, 
  Calculator, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight,
  ChevronRight,
  Info
} from 'lucide-react';

export default function FindServicesView({ setCurrentView, setSelectedWorker }) {
  const [activeTab, setActiveTab] = useState('electrical');
  const [estimateJob, setEstimateJob] = useState('switchboard');
  const [jobQty, setJobQty] = useState(2);

  const serviceCategories = [
    { id: 'electrical', name: 'Electrical Works', icon: Zap, color: '#FF6B00' },
    { id: 'plumbing', name: 'Plumbing & Drainage', icon: Wrench, color: '#0284C7' },
    { id: 'carpentry', name: 'Carpentry & Woodwork', icon: Hammer, color: '#D97706' },
    { id: 'ac', name: 'AC & Appliance Repair', icon: Wind, color: '#059669' },
    { id: 'painting', name: 'Painting & Waterproofing', icon: Paintbrush, color: '#7C3AED' },
  ];

  const rateCards = {
    electrical: [
      { name: 'Switchboard & Socket Installation / Repair', price: '₹149', time: '20 mins', icon: Zap, desc: 'Fix loose wiring, burnt sockets, or install new modular switchboard.' },
      { name: 'Ceiling Fan Installation & Balance', price: '₹199', time: '30 mins', icon: Zap, desc: 'Mount new ceiling fan, regulator replacement, or fix squeaking noise.' },
      { name: 'MCB / Fuse Box Replacement & Repair', price: '₹299', time: '45 mins', icon: Zap, desc: 'Fix tripping MCB, main DB line check, or replace damaged breakers.' },
      { name: 'Complete Room Rewiring (Per Room)', price: '₹799', time: '2-3 hrs', icon: Zap, desc: 'Concealed copper wiring with heavy load PVC piping & earthing check.' },
      { name: 'Inverter & Heavy Battery Installation', price: '₹399', time: '40 mins', icon: Zap, desc: 'Connect inverter line, battery water level check, and bypass switch.' },
      { name: 'Chandelier & Decorative LED Downlights', price: '₹249', time: '30 mins', icon: Zap, desc: 'Precision ceiling drilling and LED driver wiring.' }
    ],
    plumbing: [
      { name: 'Tap Repair & Gasket Replacement', price: '₹129', time: '15 mins', icon: Wrench, desc: 'Fix leaking taps, replace washers, or install new brass valves.' },
      { name: 'Basin / Sink Drain Unclogging', price: '₹249', time: '30 mins', icon: Wrench, desc: 'Clear stubborn blockages using high pressure drain snakes.' },
      { name: 'Flush Tank / Commode Repair', price: '₹299', time: '40 mins', icon: Wrench, desc: 'Fix internal flush mechanism, syphon replacement, or inlet valve.' },
      { name: 'Geyser Repair & Water Heater Check', price: '₹349', time: '45 mins', icon: Wrench, desc: 'Thermostat replacement, heating element fix, or safety valve leak.' }
    ],
    carpentry: [
      { name: 'Door Hinge & Lock Replacement', price: '₹199', time: '30 mins', icon: Hammer, desc: 'Fix misalignment, install Godrej locks or door latches.' },
      { name: 'Furniture Assembly (Bed/Table/Wardrobe)', price: '₹499', time: '1-2 hrs', icon: Hammer, desc: 'Flatpack assembly with heavy duty wood screws.' }
    ]
  };

  const estimatePrices = {
    switchboard: 149,
    fan: 199,
    mcb: 299,
    rewiring: 799
  };

  const currentRateList = rateCards[activeTab] || rateCards.electrical;

  return (
    <div style={{ background: '#F8FAFC', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Search Header */}
      <section style={{ background: '#0B4F9C', color: '#ffffff', padding: '3.5rem 0 4rem 0' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#FFD8BF', marginBottom: '1rem' }}>
            Official Standard Rate Cards
          </span>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: '#ffffff' }}>
            Find Skilled Services & Transparent Upfront Rates
          </h1>
          <p style={{ color: '#93C5FD', fontSize: '1.05rem', marginBottom: '2rem' }}>
            Zero estimation friction. Know exactly what you pay before booking any verified professional in your city.
          </p>

          {/* Search Box */}
          <div style={{
            background: '#ffffff',
            borderRadius: '16px',
            padding: '0.6rem 1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.8rem',
            boxShadow: 'var(--shadow-xl)'
          }}>
            <Search size={22} color="#0B4F9C" />
            <input 
              type="text" 
              placeholder="Search for repair, wiring, pipe fit, AC service..." 
              style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontSize: '1rem', color: '#0F172A' }}
            />
            <button className="btn btn-accent btn-sm">Search</button>
          </div>
        </div>
      </section>

      {/* Category Pills & Directory */}
      <div className="container" style={{ marginTop: '-2rem' }}>
        
        {/* Category Tabs Bar */}
        <div style={{
          background: '#ffffff',
          borderRadius: '16px',
          padding: '0.75rem',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          gap: '0.75rem',
          overflowX: 'auto',
          border: '1px solid var(--border-light)',
          marginBottom: '2.5rem'
        }}>
          {serviceCategories.map((cat) => {
            const IconC = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.65rem 1.2rem',
                  borderRadius: '12px',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  background: isActive ? 'var(--primary-blue)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-main)',
                  border: 'none',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                <IconC size={18} color={isActive ? '#ffffff' : cat.color} />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
          
          {/* Main Rate Cards Grid (8 Cols) */}
          <div style={{ gridColumn: 'span 8' }} className="col-mobile-12">
            <h2 style={{ fontSize: '1.6rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Standard Fixed Rate List</span>
              <span className="badge badge-verified">30-Day Guarantee</span>
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {currentRateList.map((item, idx) => (
                <div 
                  key={idx}
                  className="glass-card"
                  style={{ padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}
                >
                  <div style={{ flex: 1, minWidth: '250px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                      <h3 style={{ fontSize: '1.1rem', color: '#0F172A' }}>{item.name}</h3>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '0.5rem' }}>{item.desc}</p>
                    <span style={{ fontSize: '0.78rem', color: '#0B4F9C', fontWeight: 600, background: '#EFF6FF', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
                      ⏱ Avg Time: {item.time}
                    </span>
                  </div>

                  <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                    <div>
                      <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0F172A' }}>{item.price}</span>
                      <span style={{ fontSize: '0.75rem', color: '#64748B', display: 'block' }}>Per service</span>
                    </div>

                    <button 
                      onClick={() => setCurrentView('nearby')}
                      className="btn btn-accent btn-sm"
                    >
                      Book Pro Near You
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Instant Cost Calculator Widget (4 Cols) */}
          <div style={{ gridColumn: 'span 4' }} className="col-mobile-12">
            <div style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '1.5rem',
              border: '2px solid var(--primary-blue)',
              boxShadow: 'var(--shadow-lg)',
              position: 'sticky',
              top: '100px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--primary-blue)', marginBottom: '1rem' }}>
                <Calculator size={24} color="#FF6B00" />
                <h3 style={{ fontSize: '1.25rem' }}>Instant Cost Estimator</h3>
              </div>

              <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '1.2rem' }}>
                Calculate expected total cost before booking.
              </p>

              {/* Service Selection */}
              <div style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                  SELECT JOB TYPE:
                </label>
                <select 
                  value={estimateJob} 
                  onChange={(e) => setEstimateJob(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '10px', border: '1px solid #CBD5E1', outline: 'none', fontSize: '0.9rem', fontWeight: 600 }}
                >
                  <option value="switchboard">Switchboard / Socket Fix (₹149)</option>
                  <option value="fan">Ceiling Fan Install (₹199)</option>
                  <option value="mcb">MCB Breaker Replacement (₹299)</option>
                  <option value="rewiring">Room Rewiring (₹799)</option>
                </select>
              </div>

              {/* Quantity Counter */}
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, color: '#334155', marginBottom: '0.4rem' }}>
                  QUANTITY / ITEMS:
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <button 
                    onClick={() => setJobQty(Math.max(1, jobQty - 1))}
                    style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#F1F5F9', fontWeight: 800, fontSize: '1.2rem' }}
                  >
                    -
                  </button>
                  <span style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0F172A' }}>{jobQty}</span>
                  <button 
                    onClick={() => setJobQty(jobQty + 1)}
                    style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#F1F5F9', fontWeight: 800, fontSize: '1.2rem' }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Price Calculation Summary */}
              <div style={{ background: '#F8FAFC', padding: '1rem', borderRadius: '12px', marginBottom: '1.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#64748B', marginBottom: '0.4rem' }}>
                  <span>Base Job Charge</span>
                  <span>₹{estimatePrices[estimateJob] * jobQty}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: '#64748B', marginBottom: '0.4rem' }}>
                  <span>Safety & Convenience Fee</span>
                  <span>₹19</span>
                </div>
                <div style={{ borderTop: '1px solid #CBD5E1', paddingTop: '0.6rem', marginTop: '0.6rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 800, color: '#0F172A' }}>
                  <span>Estimated Total</span>
                  <span style={{ color: '#FF6B00' }}>₹{estimatePrices[estimateJob] * jobQty + 19}</span>
                </div>
              </div>

              <button 
                onClick={() => setCurrentView('nearby')}
                className="btn btn-accent btn-lg" 
                style={{ width: '100%' }}
              >
                <span>Find Electricians Now</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
