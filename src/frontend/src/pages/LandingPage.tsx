import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AlertCircle,
  Crown,
  FileText,
  Globe,
  Lock,
  Rocket,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { SiTelegram, SiX } from "react-icons/si";
import type { Page } from "../App";

interface LandingPageProps {
  onNavigate: (page: Page) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-8">
          <div className="inline-flex gap-3 flex-wrap justify-center mb-6">
            <Badge className="bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold px-4 py-2 text-sm animate-pulse shadow-neon-golden">
              <Globe className="w-4 h-4 mr-2 inline" />
              Fully Public & Accessible
            </Badge>
            <Badge className="bg-gradient-to-r from-neon-cyan to-dark-green text-white font-bold px-4 py-2 text-sm animate-pulse shadow-neon-cyan">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Free Internet Identity Login
            </Badge>
            <Badge className="bg-gradient-to-r from-dark-green to-neon-golden text-white font-bold px-4 py-2 text-sm animate-pulse shadow-dark-green">
              <Lock className="w-4 h-4 mr-2 inline" />
              ICP Payment for Premium
            </Badge>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden via-neon-cyan to-dark-green animate-gradient leading-tight">
            QuantumMint
          </h1>

          <p className="text-2xl text-foreground max-w-4xl mx-auto leading-relaxed">
            QuantumMint is a futuristic AI-powered crypto creation engine built
            on the Internet Computer blockchain. Create professional
            whitepapers, tokenomics, branding systems, roadmaps, and complete
            project packages with breathtaking golden visuals, quantum-styled
            documents, and deeply intelligent AI. QuantumMint transforms your
            imagination into decentralized reality. Every idea becomes a
            masterpiece. Every user becomes a creator. This is your future —
            built in gold.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Button
              onClick={() => onNavigate("dashboard")}
              className="bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold px-8 py-6 text-lg rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Get Started - Free Access
            </Button>
            <Button
              onClick={() => onNavigate("about")}
              variant="outline"
              className="border-neon-golden/50 hover:border-neon-golden hover:bg-neon-golden/10 text-white font-bold px-8 py-6 text-lg rounded-lg transition-all duration-300"
            >
              Learn More
            </Button>
          </div>

          {/* FOMO Microcopy */}
          <div className="mt-6 p-4 bg-neon-golden/10 border border-neon-golden/30 rounded-lg inline-block">
            <p className="text-neon-golden font-bold flex items-center gap-2">
              <AlertCircle className="w-5 h-5 animate-pulse" />
              Don't miss the future — build yours now
            </p>
          </div>

          {/* Public Access Notice */}
          <Card className="p-6 bg-gradient-to-r from-neon-cyan/10 to-dark-green/10 border-neon-cyan/30 shadow-neon-cyan max-w-3xl mx-auto">
            <div className="flex items-start gap-4">
              <Globe className="w-6 h-6 text-neon-cyan shrink-0 mt-1" />
              <div className="text-left space-y-2">
                <h3 className="text-lg font-bold text-neon-cyan font-orbitron">
                  Public Deployment Mode
                </h3>
                <p className="text-sm text-muted-foreground">
                  QuantumMint is fully public and accessible to everyone. All AI
                  modules and features are available without login requirements.
                  <span className="text-neon-cyan font-bold">
                    {" "}
                    Free Internet Identity login
                  </span>{" "}
                  unlocks ICP Ledger integration, wallet management, and
                  transaction history. Premium features require ICP payment
                  while maintaining free access to basic functionality.
                </p>
              </div>
            </div>
          </Card>

          {/* Social Media Links */}
          <div className="flex items-center justify-center gap-6 pt-4">
            <a
              href="https://x.com/Quantummint3517?t=78lto4cp7VUF2wFIY9ZO3Q&s=08"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neon-golden hover:text-neon-cyan transition-colors font-medium"
            >
              <SiX className="w-5 h-5" />
              <span>Follow on X</span>
            </a>
            <a
              href="https://t.me/Quantummint72"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neon-golden hover:text-neon-cyan transition-colors font-medium"
            >
              <SiTelegram className="w-5 h-5" />
              <span>Join Telegram</span>
            </a>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 hover:border-neon-golden transition-all hover:shadow-neon-golden holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-golden to-neon-cyan flex items-center justify-center shadow-neon-golden">
                <Sparkles className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                AI-Powered Generation
              </h3>
              <p className="text-muted-foreground">
                Create professional whitepapers, tokenomics, logos, and roadmaps
                with cutting-edge AI technology
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-cyan/30 hover:border-neon-cyan transition-all hover:shadow-neon-cyan holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-cyan to-dark-green flex items-center justify-center shadow-neon-cyan">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-neon-cyan">
                ICP Blockchain
              </h3>
              <p className="text-muted-foreground">
                Secure payments and transparent transactions powered by Internet
                Computer Protocol
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-dark-green/30 hover:border-dark-green transition-all hover:shadow-dark-green holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-golden to-neon-cyan flex items-center justify-center shadow-neon-golden">
                <FileText className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-dark-green">
                You Own Everything
              </h3>
              <p className="text-muted-foreground">
                Full ownership of all generated content with client-side wallet
                control and data privacy
              </p>
            </div>
          </Card>
        </div>

        {/* Services Overview */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-cyan mb-4">
              Complete Crypto Project Suite
            </h2>
            <p className="text-muted-foreground text-lg">
              Everything you need to launch your crypto project, powered by AI
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/20 holographic-overlay">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/generated/ai-brain-neon-icon-transparent.dim_64x64.png"
                  alt="Whitepaper"
                  className="w-12 h-12"
                />
                <div>
                  <h4 className="font-bold text-neon-golden mb-2">
                    AI Whitepaper Generator
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Professional crypto whitepapers with AI assistance and
                    quantum-styled formatting
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-cyan/30 holographic-overlay">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/generated/ai-validator-icon-transparent.dim_64x64.png"
                  alt="Validator"
                  className="w-12 h-12"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-neon-cyan">
                      AI Whitepaper Validator
                    </h4>
                    <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 text-xs">
                      <Crown className="w-3 h-3 mr-1 inline" />
                      Premium
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Analyze and validate whitepapers with AI risk scoring (3
                    ICP)
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-dark-green/20 holographic-overlay">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/generated/memecoin-icon-transparent.dim_64x64.png"
                  alt="Token Logo"
                  className="w-12 h-12"
                />
                <div>
                  <h4 className="font-bold text-dark-green mb-2">
                    AI Logo Generator
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Generate cyberpunk golden-styled logos with advanced AI
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 holographic-overlay">
              <div className="flex items-start gap-4">
                <img
                  src="/assets/generated/ai-token-idea-icon-transparent.dim_64x64.png"
                  alt="Token Idea"
                  className="w-12 h-12"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-neon-golden">
                      AI Token Idea Generator
                    </h4>
                    <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 text-xs">
                      <Crown className="w-3 h-3 mr-1 inline" />
                      Premium
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Generate complete token concepts with AI validation (3 ICP)
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="p-8 bg-gradient-to-r from-neon-golden/10 via-neon-cyan/10 to-dark-green/10 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden holographic-overlay">
          <div className="text-center space-y-6">
            <TrendingUp className="w-16 h-16 mx-auto text-neon-golden radiant-loader" />
            <h3 className="text-3xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-cyan">
              Ready to Build Your Crypto Empire?
            </h3>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Join the quantum revolution. Free Internet Identity login gives
              you access to all features. Connect your wallet and start building
              today with AI-powered tools and ICP blockchain integration.
            </p>
            <Button
              onClick={() => onNavigate("dashboard")}
              className="bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold px-8 py-6 text-lg rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Get Started Now - Free Access
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
