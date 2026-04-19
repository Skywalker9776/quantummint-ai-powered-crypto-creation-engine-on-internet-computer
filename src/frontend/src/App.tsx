import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import { Suspense, lazy, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ParticleBackground from "./components/ParticleBackground";
import ProfileSetupModal from "./components/ProfileSetupModal";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "./hooks/useQueries";
import AboutPage from "./pages/AboutPage";
import Dashboard from "./pages/Dashboard";
import ExportHub from "./pages/ExportHub";
import LandingPage from "./pages/LandingPage";
import MemeCoinGenerator from "./pages/MemeCoinGenerator";
import RoadmapCreator from "./pages/RoadmapCreator";
import Settings from "./pages/Settings";
import TokenIdeaGenerator from "./pages/TokenIdeaGenerator";
import TokenomicsBuilder from "./pages/TokenomicsBuilder";
import UserProfile from "./pages/UserProfile";
import Wallet from "./pages/Wallet";
import WhitepaperGenerator from "./pages/WhitepaperGenerator";
import WhitepaperValidator from "./pages/WhitepaperValidator";

// Lazy-loaded quantum feature pages
const TokenEconomySimulator = lazy(
  () => import("./pages/TokenEconomySimulator"),
);
const QuantumDaoArchitect = lazy(() => import("./pages/QuantumDaoArchitect"));
const NeuralBrandingForge = lazy(() => import("./pages/NeuralBrandingForge"));
const ComplianceGuardian = lazy(() => import("./pages/ComplianceGuardian"));
const InvestorSentimentMatrix = lazy(
  () => import("./pages/InvestorSentimentMatrix"),
);
const OnChainKnowledgeGraph = lazy(
  () => import("./pages/OnChainKnowledgeGraph"),
);
const NftGovernance = lazy(() => import("./pages/NftGovernance"));
const QuantumParallelGenerator = lazy(
  () => import("./pages/QuantumParallelGenerator"),
);
const AutonomousLaunchProtocol = lazy(
  () => import("./pages/AutonomousLaunchProtocol"),
);
const AdaptiveWhitepaperComposer = lazy(
  () => import("./pages/AdaptiveWhitepaperComposer"),
);

export type Page =
  | "landing"
  | "about"
  | "dashboard"
  | "wallet"
  | "whitepaper"
  | "whitepaper-validator"
  | "tokenomics"
  | "memecoin"
  | "token-idea"
  | "roadmap"
  | "export"
  | "profile"
  | "settings"
  | "token-simulator"
  | "dao-architect"
  | "neural-branding"
  | "compliance"
  | "sentiment-matrix"
  | "knowledge-graph"
  | "nft-governance"
  | "parallel-generator"
  | "launch-protocol"
  | "adaptive-whitepaper";

function QuantumLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="space-y-4 w-64">
        <Skeleton className="h-8 w-full bg-muted/30" />
        <Skeleton className="h-4 w-3/4 bg-muted/20" />
        <Skeleton className="h-4 w-1/2 bg-muted/20" />
      </div>
    </div>
  );
}

export default function App() {
  const { identity } = useInternetIdentity();
  const {
    data: userProfile,
    isLoading: profileLoading,
    isFetched,
  } = useGetCallerUserProfile();
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  const isAuthenticated = !!identity;
  const showProfileSetup =
    isAuthenticated && !profileLoading && isFetched && userProfile === null;

  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage onNavigate={setCurrentPage} />;
      case "about":
        return <AboutPage onNavigate={setCurrentPage} />;
      case "dashboard":
        return <Dashboard onNavigate={setCurrentPage} />;
      case "wallet":
        return <Wallet onBack={() => setCurrentPage("dashboard")} />;
      case "whitepaper":
        return (
          <WhitepaperGenerator onBack={() => setCurrentPage("dashboard")} />
        );
      case "whitepaper-validator":
        return (
          <WhitepaperValidator onBack={() => setCurrentPage("dashboard")} />
        );
      case "tokenomics":
        return <TokenomicsBuilder onBack={() => setCurrentPage("dashboard")} />;
      case "memecoin":
        return <MemeCoinGenerator onBack={() => setCurrentPage("dashboard")} />;
      case "token-idea":
        return (
          <TokenIdeaGenerator onBack={() => setCurrentPage("dashboard")} />
        );
      case "roadmap":
        return <RoadmapCreator onBack={() => setCurrentPage("dashboard")} />;
      case "export":
        return <ExportHub onBack={() => setCurrentPage("dashboard")} />;
      case "profile":
        return <UserProfile onBack={() => setCurrentPage("dashboard")} />;
      case "settings":
        return <Settings onBack={() => setCurrentPage("dashboard")} />;
      case "token-simulator":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <TokenEconomySimulator onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "dao-architect":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <QuantumDaoArchitect onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "neural-branding":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <NeuralBrandingForge onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "compliance":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <ComplianceGuardian onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "sentiment-matrix":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <InvestorSentimentMatrix
              onBack={() => setCurrentPage("dashboard")}
            />
          </Suspense>
        );
      case "knowledge-graph":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <OnChainKnowledgeGraph onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "nft-governance":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <NftGovernance onBack={() => setCurrentPage("dashboard")} />
          </Suspense>
        );
      case "parallel-generator":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <QuantumParallelGenerator
              onBack={() => setCurrentPage("dashboard")}
            />
          </Suspense>
        );
      case "launch-protocol":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <AutonomousLaunchProtocol
              onBack={() => setCurrentPage("dashboard")}
            />
          </Suspense>
        );
      case "adaptive-whitepaper":
        return (
          <Suspense fallback={<QuantumLoader />}>
            <AdaptiveWhitepaperComposer
              onBack={() => setCurrentPage("dashboard")}
            />
          </Suspense>
        );
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      <ParticleBackground />
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 relative z-10">{renderPage()}</main>
      <Footer onNavigate={setCurrentPage} />
      {showProfileSetup && <ProfileSetupModal referrerUsername={null} />}
      <Toaster />
    </div>
  );
}
