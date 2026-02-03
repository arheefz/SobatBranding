
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Marketplace from './pages/Marketplace';
import ServiceDetail from './pages/ServiceDetail';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Checkout from './pages/Checkout';
import ChatRoomPage from './pages/ChatRoomPage';
import FreelancerOnboarding from './pages/FreelancerOnboarding';
import CreateService from './pages/CreateService';
import AuthModal from './components/AuthModal';
import { UserRole, User, ServicePackage, Service, FreelancerStatus } from './types';
import { MOCK_SERVICES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'marketplace' | 'service' | 'dashboard' | 'history' | 'checkout' | 'chat' | 'onboarding' | 'create-service'>('home');
  const [services, setServices] = useState<Service[]>(MOCK_SERVICES);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<ServicePackage | null>(null);
  const [activeCategory, setActiveCategory] = useState('Semua');
  
  // Auth State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authRedirectAction, setAuthRedirectAction] = useState<{page: any, service?: Service} | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (user: User) => {
    const userWithStatus = { 
      ...user, 
      freelancerStatus: FreelancerStatus.VERIFIED,
      role: UserRole.FREELANCER 
    };
    setCurrentUser(userWithStatus);
    setIsAuthModalOpen(false);
    showNotification(`Selamat datang, ${user.name}!`);
    
    if (authRedirectAction) {
      setCurrentPage(authRedirectAction.page);
      if (authRedirectAction.service) setSelectedService(authRedirectAction.service);
      setAuthRedirectAction(null);
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage('home');
    showNotification("Sampai jumpa kembali!");
  };

  const handleStartSelling = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }

    if (currentUser.freelancerStatus === FreelancerStatus.VERIFIED) {
      setCurrentPage('dashboard');
    } else {
      setCurrentPage('onboarding');
    }
  };

  const handleCreateService = (newService: Service) => {
    setServices([newService, ...services]);
    showNotification("Jasa Anda berhasil dipublikasikan!");
    setCurrentPage('marketplace');
    setActiveCategory('Semua');
  };

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setCurrentPage('marketplace');
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <LandingPage 
            onExplore={() => { setActiveCategory('Semua'); setCurrentPage('marketplace'); }} 
            onHistory={() => setCurrentPage('history')}
            onSelectCategory={handleCategorySelect}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        );
      case 'marketplace':
        return (
          <Marketplace 
            services={services} 
            initialCategory={activeCategory}
            onSelectService={(id) => { 
              const svc = services.find((s:any) => s.id === id);
              setSelectedService(svc || null);
              setCurrentPage('service'); 
              window.scrollTo(0,0); 
            }} 
          />
        );
      case 'service':
        return (
          <ServiceDetail 
            service={selectedService!} 
            isLoggedIn={!!currentUser}
            onBack={() => setCurrentPage('marketplace')} 
            onOrderInitiate={(pkg) => {
              if (!currentUser) {
                setAuthRedirectAction({ page: 'service', service: selectedService! });
                setIsAuthModalOpen(true);
              } else {
                setSelectedPackage(pkg);
                setCurrentPage('checkout');
              }
            }}
            onContactInitiate={() => {
              if (!currentUser) {
                setAuthRedirectAction({ page: 'service', service: selectedService! });
                setIsAuthModalOpen(true);
              } else {
                setCurrentPage('chat');
              }
            }}
          />
        );
      case 'onboarding':
        return (
          <FreelancerOnboarding 
            user={currentUser!} 
            onComplete={(status) => {
              setCurrentUser({ ...currentUser!, freelancerStatus: status });
              showNotification("Aplikasi Anda sedang ditinjau!");
              setCurrentPage('home');
            }}
          />
        );
      case 'create-service':
        return (
          <CreateService 
            currentUser={currentUser!}
            onComplete={handleCreateService}
            onCancel={() => setCurrentPage('dashboard')}
          />
        );
      case 'checkout':
        return (
          <Checkout 
            service={selectedService!} 
            pkg={selectedPackage!} 
            onSuccess={() => {
              showNotification("Bukti transfer terkirim!");
              setCurrentPage('dashboard');
            }}
            onCancel={() => setCurrentPage('service')}
          />
        );
      case 'chat':
        return <ChatRoomPage service={selectedService!} currentUser={currentUser!} onBack={() => setCurrentPage('service')} />;
      case 'dashboard':
        return <Dashboard role={currentUser?.role || UserRole.CLIENT} user={currentUser} onCreateService={() => setCurrentPage('create-service')} onChangeRole={() => {}} />;
      case 'history':
        return <History onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onExplore={() => { setActiveCategory('Semua'); setCurrentPage('marketplace'); }} onHistory={() => setCurrentPage('history')} onSelectCategory={handleCategorySelect} onOpenAuth={() => setIsAuthModalOpen(true)} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {notification && (
        <div className="fixed top-24 right-4 z-[100] bg-[#1a365d] text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 flex items-center space-x-3 animate-slide-in">
          <div className="w-2 h-2 bg-[#f38d2c] rounded-full animate-pulse"></div>
          <span className="font-bold text-sm">{notification}</span>
        </div>
      )}
      
      <Header 
        currentPage={currentPage} 
        onNavigate={(p) => { 
          if(p === 'marketplace') setActiveCategory('Semua'); 
          setCurrentPage(p); 
        }} 
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onStartSelling={handleStartSelling}
      />

      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer onNavigate={(p) => { 
          if(p === 'marketplace') setActiveCategory('Semua'); 
          setCurrentPage(p); 
        }} 
      />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSuccess={handleLogin} 
      />
    </div>
  );
};

export default App;
