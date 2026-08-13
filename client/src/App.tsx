import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

import Header from './components/Header';
import Footer from '../../src/components/Footer'; // Reusing Stitch design components
import LandingView from '../../src/views/LandingView';
import NearbyElectriciansView from '../../src/views/NearbyElectriciansView';
import FindServicesView from '../../src/views/FindServicesView';
import WorkerProfileView from '../../src/views/WorkerProfileView';
import BookingModalView from '../../src/views/BookingModalView';
import BookingConfirmedView from '../../src/views/BookingConfirmedView';
import CompareElectriciansView from '../../src/views/CompareElectriciansView';
import UserDashboardView from '../../src/views/UserDashboardView';
import WorkerDashboardView from '../../src/views/WorkerDashboardView';
import WorkerEarningsView from '../../src/views/WorkerEarningsView';
import AdminCommandCenterView from '../../src/views/AdminCommandCenterView';
import WorkerVerificationView from '../../src/views/WorkerVerificationView';
import DesignSystemView from '../../src/views/DesignSystemView';

import { SetuAIChatbot } from './components/SetuAIChatbot';
import { MockPaymentModal } from './components/MockPaymentModal';
import { AuthPage } from './pages/AuthPage';

function AppContent() {
  const { user, logout } = useAuth();
  const [currentView, setCurrentView] = useState<string>('landing');
  const [selectedLocation, setSelectedLocation] = useState<string>('Sector 62, Noida');
  const [selectedWorker, setSelectedWorker] = useState<any>(null);
  const [bookingDetails, setBookingDetails] = useState<any>(null);
  const [selectedApplicant, setSelectedApplicant] = useState<any>(null);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showPaymentModal, setShowPaymentModal] = useState<boolean>(false);
  const [paymentBooking, setPaymentBooking] = useState<any>(null);

  const handleOpenPayment = (booking: any) => {
    setPaymentBooking(booking);
    setShowPaymentModal(true);
  };

  const renderCurrentView = () => {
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
      case 'auth':
        return <AuthPage onSuccess={() => setCurrentView('landing')} />;
      default:
        return <LandingView setCurrentView={setCurrentView} selectedLocation={selectedLocation} setSelectedWorker={setSelectedWorker} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
      />

      <main className="flex-1">
        {renderCurrentView()}
      </main>

      <Footer setCurrentView={setCurrentView} />

      {/* Floating Setu AI Drawer */}
      <SetuAIChatbot onNavigate={(view) => setCurrentView(view)} />

      {/* Interactive Mock Payment Modal */}
      {paymentBooking && (
        <MockPaymentModal 
          booking={paymentBooking}
          isOpen={showPaymentModal}
          onClose={() => setShowPaymentModal(false)}
          onPaymentComplete={() => {
            setCurrentView('user-dashboard');
          }}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
