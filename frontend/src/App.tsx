import { useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import WhitepaperGenerator from './pages/WhitepaperGenerator';
import WhitepaperValidator from './pages/WhitepaperValidator';
import TokenomicsBuilder from './pages/TokenomicsBuilder';
import MemeCoinGenerator from './pages/MemeCoinGenerator';
import TokenIdeaGenerator from './pages/TokenIdeaGenerator';
import RoadmapCreator from './pages/RoadmapCreator';
import ExportHub from './pages/ExportHub';
import UserProfile from './pages/UserProfile';
import Wallet from './pages/Wallet';
import Settings from './pages/Settings';
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import ProfileSetupModal from './components/ProfileSetupModal';
import ParticleBackground from './components/ParticleBackground';
import { Toaster } from '@/components/ui/sonner';

export type Page = 'landing' | 'about' | 'dashboard' | 'wallet' | 'whitepaper' | 'whitepaper-validator' | 'tokenomics' | 'memecoin' | 'token-idea' | 'roadmap' | 'export' | 'profile' | 'settings';

export default function App() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'wallet':
        return <Wallet onBack={() => setCurrentPage('dashboard')} />;
      case 'whitepaper':
        return <WhitepaperGenerator onBack={() => setCurrentPage('dashboard')} />;
      case 'whitepaper-validator':
        return <WhitepaperValidator onBack={() => setCurrentPage('dashboard')} />;
      case 'tokenomics':
        return <TokenomicsBuilder onBack={() => setCurrentPage('dashboard')} />;
      case 'memecoin':
        return <MemeCoinGenerator onBack={() => setCurrentPage('dashboard')} />;
      case 'token-idea':
        return <TokenIdeaGenerator onBack={() => setCurrentPage('dashboard')} />;
      case 'roadmap':
        return <RoadmapCreator onBack={() => setCurrentPage('dashboard')} />;
      case 'export':
        return <ExportHub onBack={() => setCurrentPage('dashboard')} />;
      case 'profile':
        return <UserProfile onBack={() => setCurrentPage('dashboard')} />;
      case 'settings':
        return <Settings onBack={() => setCurrentPage('dashboard')} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <ParticleBackground />
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 relative z-10">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      {showProfileSetup && <ProfileSetupModal referrerUsername={null} />}
      <Toaster />
    </div>
  );
}
