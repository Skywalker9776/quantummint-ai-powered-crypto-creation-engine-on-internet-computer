import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Atom,
  Brain,
  ChevronDown,
  Cpu,
  FileText,
  Fingerprint,
  Globe,
  Info,
  Layers,
  Lock,
  Network,
  Rocket,
  Shield,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Page } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetAllDaoArchitectures,
  useGetAllTokenSimulations,
  useGetCallerUserProfile,
} from "../hooks/useQueries";

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

interface QuantumCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  page: Page;
  color: "cyan" | "gold" | "magenta" | "green";
  badge?: string;
  price?: string;
  onNavigate: (page: Page) => void;
  index: number;
}

const colorMap = {
  cyan: {
    border: "border-neon-cyan/40 hover:border-neon-cyan",
    iconBg: "bg-neon-cyan/10",
    title: "text-neon-cyan",
    shadow: "hover:shadow-neon-cyan",
    badge: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50",
    glow: "rgba(0,255,224,0.15)",
  },
  gold: {
    border: "border-neon-golden/40 hover:border-neon-golden",
    iconBg: "bg-neon-golden/10",
    title: "text-neon-golden",
    shadow: "hover:shadow-neon-golden",
    badge: "bg-neon-golden/20 text-neon-golden border-neon-golden/50",
    glow: "rgba(255,215,0,0.15)",
  },
  magenta: {
    border: "border-neon-magenta/40 hover:border-neon-magenta",
    iconBg: "bg-neon-magenta/10",
    title: "text-neon-magenta",
    shadow: "hover:shadow-neon-magenta",
    badge: "bg-neon-magenta/20 text-neon-magenta border-neon-magenta/50",
    glow: "rgba(255,0,255,0.12)",
  },
  green: {
    border: "border-dark-green/40 hover:border-dark-green",
    iconBg: "bg-dark-green/10",
    title: "text-dark-green",
    shadow: "hover:shadow-dark-green",
    badge: "bg-dark-green/20 text-dark-green border-dark-green/50",
    glow: "rgba(50,205,50,0.12)",
  },
};

function QuantumCard({
  title,
  description,
  icon,
  page,
  color,
  badge,
  price,
  onNavigate,
  index,
}: QuantumCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const c = colorMap[color];

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateZ(8px)`;
  };

  const handleMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(800px) rotateY(0deg) rotateX(0deg) translateZ(0px)";
    }
  };

  return (
    <button
      ref={cardRef}
      type="button"
      data-ocid={`dashboard.module.item.${index + 1}`}
      onClick={() => onNavigate(page)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-xl border text-left ${c.border} ${c.shadow} bg-card/40 backdrop-blur-md cursor-pointer transition-all duration-300 holographic-overlay w-full`}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 0.15s ease-out, box-shadow 0.3s ease",
      }}
    >
      {/* Holographic shimmer overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
        style={{
          background: `radial-gradient(ellipse at 60% 30%, ${c.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Top badges */}
      {badge && (
        <div className="absolute top-3 right-3 z-10">
          <Badge
            className={`${c.badge} text-[10px] font-bold px-2 py-0.5 border`}
          >
            {badge}
          </Badge>
        </div>
      )}

      <div className="p-5 space-y-3">
        {/* Icon */}
        <div
          className={`w-12 h-12 rounded-lg ${c.iconBg} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
        >
          <div className={`${c.title} w-6 h-6`}>{icon}</div>
        </div>

        {/* Title */}
        <h3
          className={`text-base font-bold font-orbitron ${c.title} leading-tight`}
        >
          {title}
        </h3>

        {/* Description */}
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Price badge */}
        {price && (
          <div
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-md border ${c.badge} text-xs font-mono font-bold`}
          >
            <Zap className="w-3 h-3" />
            {price}
          </div>
        )}
      </div>

      {/* Bottom glow line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${c.glow.replace("0.15", "0.8")}, transparent)`,
        }}
      />
    </button>
  );
}

// FOMO Ticker Component
function FomoTicker({ count }: { count: number }) {
  const [display, setDisplay] = useState(count);
  useEffect(() => {
    const interval = setInterval(() => {
      setDisplay((prev) => prev + Math.floor(Math.random() * 3));
    }, 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      data-ocid="dashboard.fomo_ticker"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-neon-golden/30 bg-neon-golden/5"
    >
      <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
      <span className="text-sm font-mono text-neon-golden font-bold">
        {display.toLocaleString()}
      </span>
      <span className="text-sm text-muted-foreground">
        quantum projects launched today
      </span>
    </div>
  );
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();
  const { data: simulations = [] } = useGetAllTokenSimulations();
  const { data: daos = [] } = useGetAllDaoArchitectures();

  const isAuthenticated = !!identity;
  const principal = identity?.getPrincipal();
  const principalText = principal?.toString();
  const isPremiumAdmin =
    principalText ===
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
  const fomoCount = 2847 + simulations.length + daos.length;

  const originalModules = [
    {
      title: "AI Whitepaper Generator",
      description:
        "Generate professional investor-ready whitepapers with AI-powered content and quantum-styled neon formatting",
      icon: <FileText className="w-full h-full" />,
      page: "whitepaper" as Page,
      color: "gold" as const,
    },
    {
      title: "AI Tokenomics Builder",
      description:
        "Create comprehensive tokenomics with distribution charts, vesting schedules and liquidity plans",
      icon: <Layers className="w-full h-full" />,
      page: "tokenomics" as Page,
      color: "cyan" as const,
    },
    {
      title: "AI Logo Generator",
      description:
        "Generate cyberpunk neon-styled logos with multiple format exports and brand kit options",
      icon: <Atom className="w-full h-full" />,
      page: "memecoin" as Page,
      color: "magenta" as const,
    },
    {
      title: "AI Roadmap Creator",
      description:
        "Build interactive roadmaps with glowing timeline visualizations and milestone tracking",
      icon: <Rocket className="w-full h-full" />,
      page: "roadmap" as Page,
      color: "green" as const,
    },
    {
      title: "AI Token Idea Generator",
      description:
        "Generate complete token concepts with name, tokenomics, and roadmap bundle",
      icon: <Brain className="w-full h-full" />,
      page: "token-idea" as Page,
      color: "gold" as const,
      price: "3 ICP",
    },
    {
      title: "AI Whitepaper Validator",
      description:
        "Analyze whitepapers with AI-powered risk scoring, improvement suggestions and grade reports",
      icon: <Shield className="w-full h-full" />,
      page: "whitepaper-validator" as Page,
      color: "cyan" as const,
      price: "3 ICP",
    },
    {
      title: "Export Center",
      description:
        "Centralized hub for all generated content with PDF, Word, PNG and ZIP export formats",
      icon: <ChevronDown className="w-full h-full" />,
      page: "export" as Page,
      color: "magenta" as const,
    },
    {
      title: "User Profile",
      description:
        "Manage your profile, ICP Ledger wallet, referrals, and complete transaction history",
      icon: <Fingerprint className="w-full h-full" />,
      page: "profile" as Page,
      color: "green" as const,
    },
  ];

  const quantumModules = [
    {
      title: "Token Economy Simulator",
      description:
        "Quantum-inspired simulation predicting tokenomics evolution, market volatility, and holder behavior across time",
      icon: <Cpu className="w-full h-full" />,
      page: "token-simulator" as Page,
      color: "cyan" as const,
      badge: "ZERO COMPETITION",
      price: "3 ICP",
    },
    {
      title: "Quantum DAO Architect",
      description:
        "AI designs full DAO governance structures, smart contract policies and automated treasury logic on-chain",
      icon: <Network className="w-full h-full" />,
      page: "dao-architect" as Page,
      color: "gold" as const,
      badge: "5D QUANTUM",
      price: "3 ICP",
    },
    {
      title: "Neural Branding Forge",
      description:
        "Living logos and holographic visuals that evolve dynamically with market sentiment and token milestones",
      icon: <Atom className="w-full h-full" />,
      page: "neural-branding" as Page,
      color: "magenta" as const,
      badge: "ZERO COMPETITION",
      price: "3 ICP",
    },
    {
      title: "Compliance Guardian",
      description:
        "Constantly validates project legal & KYC/KYB readiness based on changing regulations across jurisdictions",
      icon: <Shield className="w-full h-full" />,
      page: "compliance" as Page,
      color: "green" as const,
      badge: "5D QUANTUM",
      price: "3 ICP",
    },
    {
      title: "Investor Sentiment Matrix",
      description:
        "Predicts potential investor response to your token launch using trained sentiment models and market data",
      icon: <Brain className="w-full h-full" />,
      page: "sentiment-matrix" as Page,
      color: "cyan" as const,
      badge: "ZERO COMPETITION",
      price: "3 ICP",
    },
    {
      title: "On-Chain Knowledge Graph",
      description:
        "Connects project data to a visual blockchain intelligence network showing market positioning and overlaps",
      icon: <Network className="w-full h-full" />,
      page: "knowledge-graph" as Page,
      color: "gold" as const,
      badge: "5D QUANTUM",
      price: "3 ICP",
    },
    {
      title: "NFT Governance Engine",
      description:
        "Transforms each project milestone into NFT-based access keys and automated voting rights on-chain",
      icon: <Fingerprint className="w-full h-full" />,
      page: "nft-governance" as Page,
      color: "magenta" as const,
      badge: "ZERO COMPETITION",
      price: "3 ICP",
    },
    {
      title: "Quantum Parallel Generator",
      description:
        "Runs multiple AI ideation threads simultaneously for alternate project outcomes — merge the best into one",
      icon: <Layers className="w-full h-full" />,
      page: "parallel-generator" as Page,
      color: "gold" as const,
      badge: "5D QUANTUM",
      price: "3 ICP",
    },
    {
      title: "Autonomous Launch Protocol",
      description:
        "Fully automates token creation, validation, deployment and marketing pipeline on the ICP blockchain",
      icon: <Rocket className="w-full h-full" />,
      page: "launch-protocol" as Page,
      color: "cyan" as const,
      badge: "ZERO COMPETITION",
      price: "3 ICP",
    },
    {
      title: "Adaptive Whitepaper Composer",
      description:
        "Self-learning AI that writes whitepapers adapting automatically to new regulatory standards and tech trends",
      icon: <FileText className="w-full h-full" />,
      page: "adaptive-whitepaper" as Page,
      color: "magenta" as const,
      badge: "5D QUANTUM",
      price: "3 ICP",
    },
  ];

  return (
    <div
      className="container mx-auto px-4 py-12 relative z-10"
      data-ocid="dashboard.page"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Hero Header */}
        <div className="text-center space-y-6">
          <img
            src="/assets/generated/quantummint-golden-neon-logo-transparent.dim_200x200.png"
            alt="QuantumMint Logo"
            className="w-28 h-28 mx-auto quantum-pulse drop-shadow-neon-golden"
          />
          <h1 className="text-5xl md:text-7xl font-bold font-orbitron glow-text-golden tracking-wider">
            QuantumMint
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AI-Powered Crypto Creation Engine — the world's most advanced
            quantum crypto lab on Internet Computer
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge className="bg-neon-golden/20 text-neon-golden border border-neon-golden/40 px-4 py-1.5 text-sm">
              <Globe className="w-3.5 h-3.5 mr-1.5 inline" /> Fully Public
            </Badge>
            <Badge className="bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/40 px-4 py-1.5 text-sm">
              <Zap className="w-3.5 h-3.5 mr-1.5 inline" /> 20 AI Modules
            </Badge>
            <Badge className="bg-neon-magenta/20 text-neon-magenta border border-neon-magenta/40 px-4 py-1.5 text-sm">
              <Atom className="w-3.5 h-3.5 mr-1.5 inline" /> 5D Quantum Tech
            </Badge>
            <Badge className="bg-dark-green/20 text-dark-green border border-dark-green/40 px-4 py-1.5 text-sm">
              <Lock className="w-3.5 h-3.5 mr-1.5 inline" /> ICP Blockchain
            </Badge>
          </div>

          <FomoTicker count={fomoCount} />

          {isAuthenticated && userProfile && (
            <div className="flex items-center justify-center gap-3">
              <p className="text-neon-golden font-bold">
                Welcome,{" "}
                <span className="glow-text-golden">{userProfile.name}</span>
              </p>
              {isPremiumAdmin && (
                <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 shadow-neon-golden">
                  👑 CEO Admin
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Guest CTA */}
        {!isAuthenticated && (
          <Card
            className="p-6 bg-gradient-to-r from-neon-golden/8 to-neon-cyan/8 border border-neon-golden/25 holographic-card"
            data-ocid="dashboard.guest_info"
          >
            <div className="flex items-start gap-4">
              <Info className="w-5 h-5 text-neon-golden shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="text-lg font-bold text-neon-golden font-orbitron">
                  🌐 Public Mode — Free Access for Everyone
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  All 20 AI modules are publicly accessible.{" "}
                  <span className="text-neon-cyan font-semibold">
                    Connect with Internet Identity
                  </span>{" "}
                  to unlock your personal ICP Ledger wallet with SHA-224 deposit
                  addresses, on-chain transactions, and premium quantum
                  features.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Original Modules */}
        <section data-ocid="dashboard.original_modules.section">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neon-golden/30 to-transparent" />
            <h2 className="text-lg font-bold font-orbitron text-neon-golden tracking-widest whitespace-nowrap">
              ⚡ CORE MODULES
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neon-golden/30 to-transparent" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {originalModules.map((m, i) => (
              <QuantumCard
                key={m.page}
                {...m}
                index={i}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>

        {/* Quantum Advanced Modules */}
        <section data-ocid="dashboard.quantum_modules.section">
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
            <h2 className="text-lg font-bold font-orbitron glow-text-cyan tracking-widest whitespace-nowrap">
              🔮 QUANTUM ADVANCED MODULES
            </h2>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />
          </div>
          <div className="mb-4 text-center">
            <p className="text-sm text-muted-foreground">
              <span className="text-neon-magenta font-bold">
                Zero competition.
              </span>{" "}
              First in the world. Next 5 years of crypto — available today.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {quantumModules.map((m, i) => (
              <QuantumCard
                key={m.page}
                {...m}
                index={originalModules.length + i}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            data-ocid="dashboard.wallet_button"
            onClick={() => onNavigate("wallet")}
            className="bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold px-8 py-3 rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105"
          >
            <Zap className="w-4 h-4 mr-2" />
            Open ICP Wallet
          </Button>
          <Button
            data-ocid="dashboard.export_button"
            onClick={() => onNavigate("export")}
            variant="outline"
            className="border-neon-magenta/40 text-neon-magenta hover:border-neon-magenta hover:bg-neon-magenta/10 px-8 py-3"
          >
            <Layers className="w-4 h-4 mr-2" />
            Export Center
          </Button>
        </div>

        {/* Footer links */}
        <div className="text-center flex items-center justify-center gap-6 pt-2">
          <a
            href="https://x.com/Quantummint3517?t=78lto4cp7VUF2wFIY9ZO3Q&s=08"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neon-golden hover:glow-text-golden transition-colors"
            data-ocid="dashboard.twitter_link"
          >
            Twitter/X
          </a>
          <span className="text-muted-foreground/40">•</span>
          <a
            href="https://t.me/Quantummint72"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-neon-golden hover:glow-text-golden transition-colors"
            data-ocid="dashboard.telegram_link"
          >
            Telegram
          </a>
          <span className="text-muted-foreground/40">•</span>
          <button
            type="button"
            onClick={() => onNavigate("about")}
            className="text-sm text-neon-golden hover:glow-text-golden transition-colors"
            data-ocid="dashboard.about_link"
          >
            About
          </button>
          <span className="text-muted-foreground/40">•</span>
          <button
            type="button"
            onClick={() => onNavigate("settings")}
            className="text-sm text-neon-golden hover:glow-text-golden transition-colors"
            data-ocid="dashboard.settings_link"
          >
            Settings
          </button>
        </div>
      </div>
    </div>
  );
}
