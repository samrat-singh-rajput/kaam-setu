import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

// Views
import LandingView from './views/LandingView';
import NearbyElectriciansView from './views/NearbyElectriciansView';
import FindServicesView from './views/FindServicesView';
import WorkerProfileView from './views/WorkerProfileView';
import BookingModalView from './views/BookingModalView';
import BookingConfirmedView from './views/BookingConfirmedView';
import CompareElectriciansView from './views/CompareElectriciansView';
import UserDashboardView from './views/UserDashboardView';
import WorkerDashboardView from './views/WorkerDashboardView';
import WorkerEarningsView from './views/WorkerEarningsView';
import AdminCommandCenterView from './views/AdminCommandCenterView';
import WorkerVerificationView from './views/WorkerVerificationView';
import DesignSystemView from './views/DesignSystemView';

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [selectedLocation, setSelectedLocation] = useState('Sector 62, Noida');
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [selectedApplicant, setSelectedApplicant] = useState(null);

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingView setCurrentView={setCurrentView} selectedLocation={selectedLocation} setSelectedWorker={setSelectedWorker} />;
      case 'nearby':
        return <NearbyElectriciansView setCurrentView={setCurrentView} selectedLocation={selectedLocation} setSelectedWorker={setSelectedWorker} />;
      case 'find-services':
        return <FindServicesView setCurrentView={setCurrentView} setSelectedWorker={setSelectedWorker} />;
      case 'worker-profile':
        return <WorkerProfileView setCurrentView={setCurrentView} selectedWorker={selectedWorker} setSelectedWorker={setSelectedWorker} />;
      case 'booking-flow':
        return <BookingModalView setCurrentView={setCurrentView} selectedWorker={selectedWorker} selectedLocation={selectedLocation} setBookingDetails={setBookingDetails} />;
      case 'booking-confirmed':
        return <BookingConfirmedView setCurrentView={setCurrentView} bookingDetails={bookingDetails} selectedWorker={selectedWorker} />;
      case 'compare':
        return <CompareElectriciansView setCurrentView={setCurrentView} setSelectedWorker={setSelectedWorker} />;
      case 'user-dashboard':
        return <UserDashboardView setCurrentView={setCurrentView} bookingDetails={bookingDetails} />;
      case 'worker-dashboard':
        return <WorkerDashboardView setCurrentView={setCurrentView} />;
      case 'worker-earnings':
        return <WorkerEarningsView setCurrentView={setCurrentView} />;
      case 'admin-dashboard':
        return <AdminCommandCenterView setCurrentView={setCurrentView} setSelectedApplicant={setSelectedApplicant} />;
      case 'worker-verification':
        return <WorkerVerificationView setCurrentView={setCurrentView} selectedApplicant={selectedApplicant} />;
      case 'design-system':
        return <DesignSystemView />;
      default:
        return <LandingView setCurrentView={setCurrentView} selectedLocation={selectedLocation} setSelectedWorker={setSelectedWorker} />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#F8FAFC' }}>
      <Header 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      <main style={{ flex: 1 }}>
        {renderView()}
      </main>

      <Footer setCurrentView={setCurrentView} />
    </div>
  );
}
