import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  ArrowLeft,
  FileText,
  Rocket,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { SiTelegram, SiX } from "react-icons/si";
import type { Page } from "../App";

interface AboutPageProps {
  onNavigate: (page: Page) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Button
        onClick={() => onNavigate("landing")}
        variant="ghost"
        className="mb-6 text-neon-golden hover:text-neon-green transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Home
      </Button>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden via-neon-green to-dark-green animate-gradient">
            About QuantumMint
          </h1>
          <p className="text-xl text-foreground leading-relaxed">
            QuantumMint is not just an app — it is the quantum engine for crypto
            creation. Powered by advanced AI and integrated deeply with the
            Internet Computer blockchain, QuantumMint gives users tools no
            platform has ever offered before. Build your dream project with
            instant documents, ultra-futuristic visuals, and AI intelligence
            designed to unlock your imagination.
          </p>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden holographic-overlay">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-orbitron text-neon-golden">
              Our Mission
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We believe every crypto project deserves professional-grade tools
              and documentation. QuantumMint democratizes access to AI-powered
              creation tools, making it possible for anyone to build a complete
              crypto project with stunning visuals and comprehensive
              documentation — all on the decentralized Internet Computer
              blockchain.
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 hover:border-neon-golden transition-all hover:shadow-neon-golden holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-golden to-neon-green flex items-center justify-center shadow-neon-golden">
                <Sparkles className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                AI-Powered Tools
              </h3>
              <p className="text-muted-foreground">
                Advanced AI generates professional whitepapers, tokenomics
                models, logos, and roadmaps tailored to your project vision.
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-green/30 hover:border-neon-green transition-all hover:shadow-neon-green holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-green to-dark-green flex items-center justify-center shadow-neon-green">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-neon-green">
                Blockchain Security
              </h3>
              <p className="text-muted-foreground">
                Built on the Internet Computer Protocol for secure, transparent,
                and decentralized payment processing.
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-dark-green/30 hover:border-dark-green transition-all hover:shadow-dark-green holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-dark-green to-neon-green flex items-center justify-center shadow-neon-green">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-dark-green">
                Full Ownership
              </h3>
              <p className="text-muted-foreground">
                You own all generated content. Export as PDF, Word, PNG, or ZIP.
                Your data, your control.
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 hover:border-neon-golden transition-all hover:shadow-neon-golden holographic-overlay">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-neon-golden to-neon-green flex items-center justify-center shadow-neon-golden">
                <Rocket className="w-6 h-6 text-black" />
              </div>
              <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                Instant Results
              </h3>
              <p className="text-muted-foreground">
                Generate complete project packages in minutes, not weeks. Launch
                faster with quantum-styled documents.
              </p>
            </div>
          </Card>
        </div>

        <Card className="p-8 bg-gradient-to-r from-neon-golden/10 via-neon-green/10 to-dark-green/10 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden holographic-overlay">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold font-orbitron text-neon-golden">
              Premium Features
            </h2>
            <p className="text-muted-foreground text-lg">
              Unlock advanced AI capabilities with our premium features (3 ICP
              per use):
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-neon-golden shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">
                    AI Token Idea Generator:
                  </strong>{" "}
                  Complete token concepts with name, logo, tokenomics, and
                  roadmap
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-green">
                    AI Whitepaper Validator:
                  </strong>{" "}
                  Comprehensive analysis with risk scoring and improvement
                  suggestions
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-dark-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-dark-green">
                    Advanced Logo Engine:
                  </strong>{" "}
                  Enhanced customization with multiple variations and styles
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-neon-golden shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">
                    Ultra-Futuristic Exports:
                  </strong>{" "}
                  Enhanced quantum effects and holographic styling
                </span>
              </li>
            </ul>
          </div>
        </Card>

        <div className="text-center space-y-6">
          <h2 className="text-3xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green">
            Join the Community
          </h2>
          <div className="flex items-center justify-center gap-6">
            <a
              href="https://x.com/Quantummint3517?t=78lto4cp7VUF2wFIY9ZO3Q&s=08"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neon-golden hover:text-neon-green transition-colors font-medium text-lg"
            >
              <SiX className="w-6 h-6" />
              <span>Follow on X</span>
            </a>
            <a
              href="https://t.me/Quantummint72"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-neon-golden hover:text-neon-green transition-colors font-medium text-lg"
            >
              <SiTelegram className="w-6 h-6" />
              <span>Join Telegram</span>
            </a>
          </div>
          <Button
            onClick={() => onNavigate("dashboard")}
            className="bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold px-8 py-6 text-lg rounded-lg hover:shadow-neon-golden transition-all duration-300 hover:scale-105 mt-6"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Start Building Now
          </Button>
        </div>
      </div>
    </div>
  );
}
