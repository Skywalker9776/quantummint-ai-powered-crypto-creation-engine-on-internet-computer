import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import {
  Atom,
  Brain,
  ChevronDown,
  Cpu,
  FileText,
  Fingerprint,
  Home,
  Layers,
  Network,
  Rocket,
  Settings as SettingsIcon,
  Shield,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";
import type { Page } from "../App";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const quantumLabItems: { label: string; page: Page; icon: React.ReactNode }[] =
  [
    {
      label: "Token Economy Simulator",
      page: "token-simulator",
      icon: <Cpu className="w-3.5 h-3.5" />,
    },
    {
      label: "Quantum DAO Architect",
      page: "dao-architect",
      icon: <Network className="w-3.5 h-3.5" />,
    },
    {
      label: "Neural Branding Forge",
      page: "neural-branding",
      icon: <Atom className="w-3.5 h-3.5" />,
    },
    {
      label: "Compliance Guardian",
      page: "compliance",
      icon: <Shield className="w-3.5 h-3.5" />,
    },
    {
      label: "Investor Sentiment Matrix",
      page: "sentiment-matrix",
      icon: <Brain className="w-3.5 h-3.5" />,
    },
    {
      label: "On-Chain Knowledge Graph",
      page: "knowledge-graph",
      icon: <Network className="w-3.5 h-3.5" />,
    },
    {
      label: "NFT Governance Engine",
      page: "nft-governance",
      icon: <Fingerprint className="w-3.5 h-3.5" />,
    },
    {
      label: "Quantum Parallel Generator",
      page: "parallel-generator",
      icon: <Layers className="w-3.5 h-3.5" />,
    },
    {
      label: "Autonomous Launch Protocol",
      page: "launch-protocol",
      icon: <Rocket className="w-3.5 h-3.5" />,
    },
    {
      label: "Adaptive Whitepaper",
      page: "adaptive-whitepaper",
      icon: <FileText className="w-3.5 h-3.5" />,
    },
  ];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [labOpen, setLabOpen] = useState(false);

  const isAuthenticated = !!identity;
  const disabled = loginStatus === "logging-in";
  const buttonText =
    loginStatus === "logging-in"
      ? "Connecting..."
      : isAuthenticated
        ? "Disconnect"
        : "Free Login";

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : "";
        if (msg === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const isQuantumPage = quantumLabItems.some((i) => i.page === currentPage);

  return (
    <header className="relative z-20 border-b border-neon-golden/20 bg-black/95 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            type="button"
            onClick={() =>
              onNavigate(isAuthenticated ? "dashboard" : "landing")
            }
            className="flex items-center gap-3 group transition-all duration-300 hover:scale-105 shrink-0"
            data-ocid="header.logo_button"
          >
            <img
              src="/assets/generated/quantummint-golden-logo-transparent.dim_200x200.png"
              alt="QuantumMint Logo"
              className="h-10 w-10 drop-shadow-neon-golden"
            />
            <div className="text-left hidden sm:block">
              <h1 className="text-xl font-bold text-neon-golden font-orbitron tracking-wider group-hover:glow-text-golden transition-all">
                QuantumMint
              </h1>
              <p className="text-[10px] text-neon-cyan font-medium tracking-wide">
                AI-Powered Crypto Engine
              </p>
            </div>
          </button>

          {/* Nav */}
          <div className="hidden lg:flex items-center gap-1">
            <Button
              type="button"
              onClick={() => onNavigate("dashboard")}
              variant="ghost"
              size="sm"
              data-ocid="header.dashboard_link"
              className={`text-sm ${currentPage === "dashboard" ? "text-neon-golden" : "text-muted-foreground hover:text-neon-golden"}`}
            >
              <Home className="w-4 h-4 mr-1.5" /> Dashboard
            </Button>

            {isAuthenticated && (
              <Button
                type="button"
                onClick={() => onNavigate("wallet")}
                variant="ghost"
                size="sm"
                data-ocid="header.wallet_link"
                className={`text-sm ${currentPage === "wallet" ? "text-neon-cyan" : "text-muted-foreground hover:text-neon-cyan"}`}
              >
                <Wallet className="w-4 h-4 mr-1.5" /> Wallet
              </Button>
            )}

            {/* Quantum Lab Dropdown */}
            <div className="relative">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-ocid="header.quantum_lab_dropdown"
                onClick={() => setLabOpen((v) => !v)}
                onBlur={() => setTimeout(() => setLabOpen(false), 150)}
                className={`text-sm gap-1 ${isQuantumPage ? "text-neon-magenta" : "text-muted-foreground hover:text-neon-magenta"}`}
              >
                <Atom className="w-4 h-4" /> Quantum Lab{" "}
                <ChevronDown
                  className={`w-3 h-3 transition-transform ${labOpen ? "rotate-180" : ""}`}
                />
              </Button>
              {labOpen && (
                <div
                  className="absolute top-full left-0 mt-1 w-56 bg-black/95 border border-neon-magenta/30 rounded-lg shadow-neon-magenta backdrop-blur-xl overflow-hidden z-50"
                  data-ocid="header.quantum_lab_popover"
                >
                  {quantumLabItems.map((item) => (
                    <button
                      key={item.page}
                      type="button"
                      data-ocid={`header.quantum_lab.${item.page}`}
                      onClick={() => {
                        onNavigate(item.page);
                        setLabOpen(false);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-muted-foreground hover:text-neon-magenta hover:bg-neon-magenta/10 transition-colors text-left"
                    >
                      <span className="text-neon-magenta/70">{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Button
              type="button"
              onClick={() => onNavigate("about")}
              variant="ghost"
              size="sm"
              data-ocid="header.about_link"
              className={`text-sm ${currentPage === "about" ? "text-dark-green" : "text-muted-foreground hover:text-dark-green"}`}
            >
              About
            </Button>

            {isAuthenticated && (
              <Button
                type="button"
                onClick={() => onNavigate("settings")}
                variant="ghost"
                size="sm"
                data-ocid="header.settings_link"
                className={`text-sm ${currentPage === "settings" ? "text-dark-green" : "text-muted-foreground hover:text-dark-green"}`}
              >
                <SettingsIcon className="w-4 h-4 mr-1.5" /> Settings
              </Button>
            )}
          </div>

          {/* Auth Button */}
          <Button
            type="button"
            onClick={handleAuth}
            disabled={disabled}
            data-ocid="header.auth_button"
            className="relative overflow-hidden bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold px-5 py-2 rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105 disabled:opacity-50 shrink-0"
          >
            {isAuthenticated ? (
              <>
                <Zap className="w-4 h-4 mr-2 inline" />
                {buttonText}
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2 inline" />
                {buttonText}
                <Badge className="ml-2 bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50 text-[10px] px-1.5">
                  FREE
                </Badge>
              </>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
