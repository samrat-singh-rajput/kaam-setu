import React, { useState } from 'react';

export default function FindServicesView({ setCurrentView, setSelectedWorker }) {
  const [location, setLocation] = useState('Mumbai, Maharashtra');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showAiModal, setShowAiModal] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState(null);

  const categories = [
    { id: 'electrician', name: 'Electrician', icon: 'electrical_services', desc: 'Wiring, MCB fix, fan & light installation' },
    { id: 'plumber', name: 'Plumber', icon: 'plumbing', desc: 'Pipe leak, tap repair, drain unclogging' },
    { id: 'carpenter', name: 'Carpenter', icon: 'carpenter', desc: 'Door lock, hinge, furniture assembly' },
    { id: 'painter', name: 'Painter', icon: 'format_paint', desc: 'Interior paint, waterproofing, wall touchup' },
    { id: 'cleaner', name: 'Cleaner', icon: 'cleaning_services', desc: 'Deep house cleaning, sofa & bathroom cleaning' },
    { id: 'driver', name: 'Driver', icon: 'directions_car', desc: 'Outstation & local hourly driver' },
    { id: 'barber', name: 'Barber', icon: 'content_cut', desc: 'At-home haircut, beard grooming' },
    { id: 'beautician', name: 'Beautician', icon: 'spa', desc: 'Facial, waxing, salon at home' },
    { id: 'ac-repair', name: 'AC Repair', icon: 'ac_unit', desc: 'AC filter wash, gas refilling, PCB fix' },
    { id: 'appliance-repair', name: 'Appliance Repair', icon: 'kitchen', desc: 'Washing machine, fridge, microwave fix' },
    { id: 'labour', name: 'Labour', icon: 'engineering', desc: 'Construction helper, loading & unloading' },
    { id: 'farm-services', name: 'Farm Services', icon: 'agriculture', desc: 'Tractor driving, crop harvesting labor' },
  ];

  const rateCards = {
    Electrician: [
      { name: 'Switchboard & Socket Installation / Repair', price: '₹149', visitFee: '₹49', time: '20 mins', desc: 'Fix burnt sockets, loose wiring, or install new modular switchboard.' },
      { name: 'Ceiling Fan Mounting & Balancing', price: '₹199', visitFee: '₹49', time: '30 mins', desc: 'Mount new ceiling fan, regulator replacement, or fix squeaking noise.' },
      { name: 'MCB / Fuse Box Replacement', price: '₹299', visitFee: '₹49', time: '45 mins', desc: 'Fix tripping MCB breaker, main DB line inspection & fuse swap.' },
      { name: 'Complete Room Concealed Rewiring', price: '₹799', visitFee: '₹49', time: '2-3 hrs', desc: 'Heavy load PVC piping, earthing check & copper wiring installation.' },
    ],
    Plumber: [
      { name: 'Tap Repair & Washer Gasket Replacement', price: '₹129', visitFee: '₹49', time: '15 mins', desc: 'Fix leaking taps, replace internal washer, or fit brass angle valve.' },
      { name: 'Basin / Sink Drain Unclogging', price: '₹249', visitFee: '₹49', time: '30 mins', desc: 'Clear blockages using high pressure drain snakes & chemical flush.' },
      { name: 'Flush Tank / Commode Repair', price: '₹299', visitFee: '₹49', time: '40 mins', desc: 'Fix internal flush mechanism, syphon replacement, or inlet valve.' },
    ],
    Carpenter: [
      { name: 'Door Hinge & Godrej Lock Replacement', price: '₹199', visitFee: '₹49', time: '30 mins', desc: 'Fix door alignment, install new heavy locks or stainless latches.' },
      { name: 'Flatpack Furniture Assembly', price: '₹499', visitFee: '₹49', time: '1-2 hrs', desc: 'Bed, wardrobe, table assembly with precision wood drilling.' },
    ],
    'AC Repair': [
      { name: 'AC Foam Jet Servicing & Filter Wash', price: '₹499', visitFee: '₹49', time: '45 mins', desc: 'Deep chemical foam jet wash of split/window AC coils & drain check.' },
      { name: 'Gas Refilling & Leak Repair', price: '₹1,499', visitFee: '₹49', time: '1 hr', desc: 'Copper pipe leak detection, vacuum evacuation & R32/R410 gas refill.' },
    ]
  };

  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cat.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat.name);
    if (rateCards[cat.name]) {
      const el = document.getElementById('rate-cards-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCurrentView('nearby');
    }
  };

  const handleSearch = (e) => {
    e?.preventDefault();
    if (!searchQuery.trim()) return;
    const match = categories.find(c => c.name.toLowerCase().includes(searchQuery.toLowerCase()));
    if (match) {
      handleCategoryClick(match);
    } else {
      setCurrentView('nearby');
    }
  };

  const handleAiAsk = () => {
    if (!aiPrompt.trim()) return;
    const query = aiPrompt.toLowerCase();
    let matchedCat = 'Electrician';
    let matchedService = 'Switchboard & Socket Repair';
    let price = '₹149';

    if (query.includes('water') || query.includes('leak') || query.includes('pipe') || query.includes('tap') || query.includes('sink')) {
      matchedCat = 'Plumber';
      matchedService = 'Tap Repair & Washer Replacement';
      price = '₹129';
    } else if (query.includes('ac') || query.includes('cool') || query.includes('filter')) {
      matchedCat = 'AC Repair';
      matchedService = 'AC Foam Jet Servicing';
      price = '₹499';
    } else if (query.includes('wood') || query.includes('door') || query.includes('lock') || query.includes('bed')) {
      matchedCat = 'Carpenter';
      matchedService = 'Door Hinge & Lock Repair';
      price = '₹199';
    }

    setAiResponse({
      category: matchedCat,
      service: matchedService,
      price: price,
      confidence: '98% High Match',
      summary: `Based on your description ("${aiPrompt}"), Setu AI recommends a verified ${matchedCat}.`
    });
  };

  const activeRateList = rateCards[selectedCategory] || rateCards.Electrician;

  return (
    <div className="bg-[#f9f9ff] text-[#191c21] min-h-screen flex flex-col">
      <main className="flex-grow w-full max-w-[1200px] mx-auto px-4 md:px-12 py-8 flex flex-col gap-8">
        
        {/* Breadcrumbs */}
        <nav 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#424751' }}
          className="flex items-center text-sm font-label-md text-label-md text-on-surface-variant gap-2"
        >
          <button 
            onClick={() => setCurrentView('landing')} 
            style={{ color: '#424751', cursor: 'pointer', border: 'none', background: 'transparent', padding: 0 }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Home
          </button>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span style={{ color: '#00346f', fontWeight: 700 }} className="text-primary font-bold">Find Services</span>
        </nav>

        {/* Hero Search Section with Background */}
        <section 
          style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', border: '1px solid #c2c6d3', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
          className="relative rounded-2xl overflow-hidden shadow-sm border border-outline-variant"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30" 
            style={{ 
              position: 'absolute',
              inset: 0,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.3,
              backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAW39PtL3cbShNcq2aE7mRxk4wqiNRe2km6R15vEyogHB937evPAnM7vcXlez57yd4V_Rm4NY_EhTn5o65TGFTu4HliZPF-1M11rq56GyzXBnr-vBNJFWZ3J5_3teYOKrRY8dQiAcLWcoV_4ofJZG3q7qhCknjdjWB532T-cVpjwQYQBAvYr6MTpNjqIXXHA5_sff4Hs1LmrCvYNVs2RcVq70WcRAG9_r9r7ipQMP4u1npsYrrJVJ7K')" 
            }}
          />
          <div 
            style={{ position: 'relative', zIndex: 10, padding: '48px 24px', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center' }}
            className="relative z-10 p-margin-mobile md:p-margin-desktop flex flex-col gap-stack-md items-center text-center"
          >
            <h1 
              style={{ fontSize: '32px', fontWeight: 700, lineHeight: 1.3, color: '#191c21' }}
              className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface"
            >
              Find a trusted professional near you
            </h1>
            <p 
              style={{ fontSize: '18px', lineHeight: 1.6, color: '#424751', maxWidth: '672px', marginBottom: '16px' }}
              className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-4"
            >
              Book verified experts for all your home and business needs with KaamSetu's reliable marketplace.
            </p>

            {/* Search Bar Container */}
            <form 
              onSubmit={handleSearch}
              style={{
                width: '100%',
                maxWidth: '768px',
                background: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                borderRadius: '9999px',
                padding: '8px',
                display: 'flex',
                gap: '8px',
                boxShadow: '0 8px 24px rgba(0,74,153,0.08)',
                border: '1px solid #c2c6d3'
              }}
              className="w-full max-w-3xl glass-card rounded-full p-2 flex flex-col md:flex-row gap-2 shadow-[0_8px_24px_rgba(0,74,153,0.08)] border border-outline-variant"
            >
              {/* Location Selector */}
              <div 
                style={{ flex: 1, display: 'flex', alignItems: 'center', backgroundColor: '#f9f9ff', borderRadius: '9999px', padding: '12px 16px' }}
                className="flex-1 flex items-center bg-surface rounded-full md:rounded-l-full px-4 py-3 border border-transparent focus-within:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-primary mr-2" style={{ color: '#00346f', marginRight: '8px' }}>location_on</span>
                <input 
                  style={{ width: '100%', backgroundColor: 'transparent', border: 'none', outline: 'none', fontSize: '16px', color: '#191c21' }}
                  className="w-full bg-transparent border-none focus:ring-0 font-body-md text-body-md text-on-surface outline-none" 
                  placeholder="Your Location" 
                  type="text" 
                  value={location} 
                  onChange={(e) => setLocation(e.target.value)}
                />
                <span 
                  style={{ color: '#737783', cursor: 'pointer' }}
                  className="material-symbols-outlined text-outline cursor-pointer hover:text-primary" 
                  title="Detect my current location"
                  onClick={() => setLocation('Sector 62, Noida')}
                >
                  my_location
                </span>
              </div>

              <div style={{ width: '1px', backgroundColor: '#c2c6d3', margin: '8px 0' }} className="hidden md:block w-px bg-outline-variant my-2"></div>

              {/* Service Search */}
              <div 
                style={{ flex: 2, display: 'flex', alignItems: 'center', backgroundColor: '#f9f9ff', borderRadius: '9999px', padding: '12px 16px' }}
                className="flex-[2] flex items-center bg-surface rounded-full md:rounded-r-full px-4 py-3 border border-transparent focus-within:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-primary mr-2" style={{ color: '#00346f', marginRight: '8px' }}>search</span>
                <input 
                  style={{ width: '100%', backgroundColor: 'transparent', border: 'none', outline: 'none', fontSize: '16px', color: '#191c21' }}
                  className="w-full bg-transparent border-none focus:ring-0 font-body-md text-body-md text-on-surface outline-none" 
                  placeholder="Search for Electrician, Plumber, etc." 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Search Button */}
              <button 
                type="submit"
                style={{
                  backgroundColor: '#fb7800',
                  color: '#ffffff',
                  padding: '12px 32px',
                  borderRadius: '9999px',
                  fontWeight: 600,
                  fontSize: '14px',
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
                className="bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary px-8 py-3 rounded-full font-label-md text-label-md transition-all shadow-sm"
              >
                Search
              </button>
            </form>
          </div>
        </section>

        {/* Main Content Grid Layout */}
        <div 
          style={{ display: 'flex', flexDirection: 'row', gap: '24px', alignItems: 'flex-start', flexWrap: 'wrap' }}
          className="flex flex-col lg:flex-row gap-gutter items-start"
        >
          
          {/* Left Column: Services Grid & Rate Cards */}
          <div style={{ flex: 1, minWidth: 0, width: '100%' }} className="flex-grow w-full">
            <div 
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}
              className="flex justify-between items-center mb-stack-md"
            >
              <h2 
                style={{ fontSize: '24px', fontWeight: 700, color: '#191c21' }}
                className="font-headline-md text-headline-md text-on-surface"
              >
                Browse Categories
              </h2>
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  style={{ fontSize: '12px', color: '#00346f', fontWeight: 600, textDecoration: 'underline' }}
                >
                  Clear search
                </button>
              )}
            </div>

            {/* Category Cards Grid */}
            <div 
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '16px' }}
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-base md:gap-stack-md"
            >
              {filteredCategories.map((cat) => (
                <div 
                  key={cat.id} 
                  onClick={() => handleCategoryClick(cat)}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '24px',
                    border: selectedCategory === cat.name ? '2px solid #00346f' : '1px solid #c2c6d3',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '8px',
                    position: 'relative',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  className="group bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-[0_8px_24px_rgba(0,74,153,0.06)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center gap-stack-sm relative overflow-hidden"
                >
                  <div 
                    style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#ededf5', display: 'flex', alignItems: 'center', justifyCenter: 'center', transition: 'background-color 0.2s' }}
                    className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-fixed transition-colors"
                  >
                    <span 
                      style={{ color: '#00346f', fontSize: '24px' }}
                      className="material-symbols-outlined text-primary text-2xl group-hover:scale-110 transition-transform"
                    >
                      {cat.icon}
                    </span>
                  </div>
                  
                  <span 
                    style={{ fontSize: '20px', fontWeight: 600, color: '#191c21', marginTop: '8px' }}
                    className="font-title-lg text-title-lg text-on-surface mt-2 group-hover:text-primary transition-colors"
                  >
                    {cat.name}
                  </span>

                  <div 
                    style={{ position: 'absolute', top: 0, right: 0, width: '64px', height: '64px', backgroundColor: '#abc7ff', borderBottomLeftRadius: '9999px', marginRight: '-32px', marginTop: '-32px', opacity: 0 }}
                    className="absolute top-0 right-0 w-16 h-16 bg-primary-fixed-dim rounded-bl-full -mr-8 -mt-8 opacity-0 group-hover:opacity-20 transition-opacity"
                  />
                </div>
              ))}
            </div>

            {/* Standard Rate Cards Detail Section */}
            <div id="rate-cards-section" style={{ marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #e2e2e9' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#191c21', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>{selectedCategory ? `${selectedCategory} Standard Rate Card` : 'Standard Transparent Rate Cards'}</span>
                    <span className="badge badge-verified" style={{ fontSize: '12px' }}>30-Day Warranty</span>
                  </h3>
                  <p style={{ fontSize: '12px', color: '#64748B', marginTop: '4px' }}>All upfront rates include government verified pro dispatch & safety insurance.</p>
                </div>
                {selectedCategory && (
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    style={{ fontSize: '12px', fontWeight: 600, color: '#00346f', textDecoration: 'underline' }}
                  >
                    View All Categories
                  </button>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {activeRateList.map((item, idx) => (
                  <div 
                    key={idx}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #e2e2e9',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '16px'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: '240px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <h4 style={{ fontSize: '16px', fontWeight: 700, color: '#191c21' }}>{item.name}</h4>
                        <span style={{ fontSize: '12px', padding: '2px 8px', borderRadius: '4px', backgroundColor: '#f3f3fa', color: '#424751', fontWeight: 500 }}>
                          Visit Fee: {item.visitFee}
                        </span>
                      </div>
                      <p style={{ fontSize: '13px', color: '#64748B', marginBottom: '8px' }}>{item.desc}</p>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#00346f', backgroundColor: '#EFF6FF', padding: '4px 8px', borderRadius: '4px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>schedule</span>
                        Avg Time: {item.time}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '20px', fontWeight: 800, color: '#191c21' }}>{item.price}</span>
                        <span style={{ fontSize: '12px', color: '#64748B', display: 'block' }}>per service</span>
                      </div>
                      <button 
                        onClick={() => setCurrentView('nearby')}
                        style={{
                          backgroundColor: '#00346f',
                          color: '#ffffff',
                          padding: '8px 20px',
                          borderRadius: '9999px',
                          fontWeight: 600,
                          fontSize: '12px',
                          border: 'none',
                          cursor: 'pointer'
                        }}
                      >
                        Book Pro Near You
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Setu AI Widget */}
          <aside 
            style={{ width: '320px', position: 'sticky', top: '112px' }}
            className="w-full lg:w-80 lg:sticky lg:top-28"
          >
            <div 
              style={{
                background: 'linear-gradient(135deg, #00346f 0%, #004a99 50%, #abc7ff 100%)',
                borderRadius: '16px',
                padding: '2px',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                overflow: 'hidden',
                position: 'relative'
              }}
              className="ai-gradient rounded-2xl p-[2px] shadow-lg overflow-hidden relative"
            >
              {/* Shimmer effect overlay */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.2), transparent)'
                }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:animate-[shimmer_2s_infinite]"
              />
              
              <div 
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  padding: '24px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  position: 'relative',
                  zIndex: 10
                }}
                className="bg-surface-container-lowest rounded-2xl p-6 h-full flex flex-col items-center text-center relative z-10"
              >
                <div 
                  style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#d7e2ff', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  className="w-16 h-16 rounded-full bg-primary-fixed mb-4 flex items-center justify-center shadow-inner"
                >
                  <span 
                    style={{ color: '#00346f', fontSize: '36px', fontVariationSettings: "'FILL' 1" }}
                    className="material-symbols-outlined text-primary text-4xl"
                  >
                    smart_toy
                  </span>
                </div>
                
                <h3 
                  style={{ fontSize: '24px', fontWeight: 700, color: '#191c21', marginBottom: '8px' }}
                  className="font-headline-md text-headline-md text-on-surface mb-2"
                >
                  Not sure who to hire?
                </h3>
                
                <p 
                  style={{ fontSize: '16px', lineHeight: 1.6, color: '#424751', marginBottom: '24px' }}
                  className="font-body-md text-body-md text-on-surface-variant mb-6"
                >
                  Describe your problem and Setu AI will recommend the right professional instantly.
                </p>
                
                <button 
                  onClick={() => setShowAiModal(true)}
                  style={{
                    width: '100%',
                    backgroundColor: '#00346f',
                    color: '#ffffff',
                    padding: '12px 24px',
                    borderRadius: '9999px',
                    fontWeight: 600,
                    fontSize: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    border: 'none',
                    cursor: 'pointer'
                  }}
                  className="w-full bg-primary text-on-primary py-3 px-6 rounded-full font-label-md text-label-md hover:bg-primary-container transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back_ios_new</span>
                  Ask Setu AI
                </button>
              </div>
            </div>
          </aside>

        </div>

      </main>

      {/* Setu AI Assistant Modal */}
      {showAiModal && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            padding: '16px',
            backdropFilter: 'blur(4px)'
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm animate-fade-in"
        >
          <div 
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              maxWidth: '448px',
              width: '100%',
              padding: '24px',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
              position: 'relative',
              border: '1px solid #e2e2e9'
            }}
          >
            <button 
              onClick={() => { setShowAiModal(false); setAiResponse(null); }}
              style={{ position: 'absolute', top: '16px', right: '16px', color: '#737783', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#d7e2ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="material-symbols-outlined text-[#00346f]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  smart_toy
                </span>
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#191c21' }}>Setu AI Recommendation</h3>
                <span style={{ fontSize: '12px', color: '#10B981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981', display: 'inline-block' }}></span>
                  Instant Diagnostics Active
                </span>
              </div>
            </div>

            {!aiResponse ? (
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#424751', textTransform: 'uppercase', marginBottom: '8px' }}>
                  What issue are you facing at home or office?
                </label>
                <textarea
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="E.g., Switchboard sparked and MCB tripped, or tap is leaking heavily from joint..."
                  style={{
                    width: '100%',
                    height: '112px',
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid #c2c6d3',
                    fontSize: '14px',
                    outline: 'none',
                    marginBottom: '16px',
                    resize: 'none'
                  }}
                />
                
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button
                    onClick={() => setShowAiModal(false)}
                    style={{ padding: '8px 16px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, color: '#424751', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAiAsk}
                    style={{ padding: '8px 24px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, backgroundColor: '#00346f', color: '#ffffff', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                  >
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>auto_awesome</span>
                    Analyze Problem
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: '#f9f9ff', padding: '16px', borderRadius: '12px', border: '1px solid #e2e2e9', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: '#00346f', backgroundColor: '#d7e2ff', padding: '2px 8px', borderRadius: '4px' }}>
                    {aiResponse.category} Recommended
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#10B981' }}>{aiResponse.confidence}</span>
                </div>
                
                <p style={{ fontSize: '12px', color: '#424751', lineHeight: 1.5 }}>{aiResponse.summary}</p>

                <div style={{ backgroundColor: '#ffffff', padding: '12px', borderRadius: '8px', border: '1px solid #e2e2e9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#191c21', display: 'block' }}>{aiResponse.service}</span>
                    <span style={{ fontSize: '10px', color: '#64748B' }}>Upfront fare starting at</span>
                  </div>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: '#fb7800' }}>{aiResponse.price}</span>
                </div>

                <div style={{ display: 'flex', gap: '8px', paddingTop: '8px' }}>
                  <button
                    onClick={() => setAiResponse(null)}
                    style={{ flex: 1, padding: '8px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, border: '1px solid #c2c6d3', color: '#424751', backgroundColor: '#ffffff', cursor: 'pointer' }}
                  >
                    Try Another
                  </button>
                  <button
                    onClick={() => {
                      setShowAiModal(false);
                      setCurrentView('nearby');
                    }}
                    style={{ flex: 1, padding: '8px', borderRadius: '9999px', fontSize: '12px', fontWeight: 600, backgroundColor: '#fb7800', color: '#ffffff', border: 'none', cursor: 'pointer' }}
                  >
                    Book Recommended Pro
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
