import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import ModuleCard from '../components/ModuleCard';
import { Info, Globe, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import type { Page } from '../App';

interface DashboardProps {
  onNavigate: (page: Page) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const { identity } = useInternetIdentity();
  const { data: userProfile } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const principal = identity?.getPrincipal();
  const principalText = principal?.toString();
  const isPremiumAdmin = principalText === '06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03';

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-6">
          <img 
            src="/assets/generated/quantummint-golden-neon-logo-transparent.dim_200x200.png" 
            alt="QuantumMint Logo" 
            className="w-32 h-32 mx-auto animate-pulse"
          />
          <h1 className="text-6xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden via-neon-green to-dark-green">
            QuantumMint
          </h1>
          <p className="text-2xl text-muted-foreground max-w-3xl mx-auto">
            AI-Powered Crypto Creation Engine on Internet Computer
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 text-sm px-4 py-1">
              <Globe className="w-4 h-4 mr-2 inline" />
              Fully Public & Accessible
            </Badge>
            <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 text-sm px-4 py-1">
              ✓ Free Internet Identity Login
            </Badge>
            <Badge className="bg-dark-green/20 text-dark-green border-dark-green/50 text-sm px-4 py-1">
              <Lock className="w-4 h-4 mr-2 inline" />
              ICP Payment for Premium
            </Badge>
          </div>
          {isAuthenticated && userProfile && (
            <div className="flex items-center justify-center gap-4">
              <p className="text-lg text-neon-golden">
                Welcome back, <span className="font-bold">{userProfile.name}</span>!
              </p>
              {isPremiumAdmin && (
                <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 shadow-neon-golden">
                  Premium Admin
                </Badge>
              )}
            </div>
          )}
        </div>

        {!isAuthenticated && (
          <Card className="p-8 bg-gradient-to-r from-neon-golden/10 to-neon-green/10 border-neon-golden/30 shadow-neon-golden">
            <div className="flex items-start gap-4">
              <Info className="w-6 h-6 text-neon-golden shrink-0 mt-1" />
              <div className="space-y-3">
                <p className="text-xl font-bold text-neon-golden font-orbitron">
                  🌐 Public Deployment Mode - Free Access for Everyone
                </p>
                <p className="text-base text-muted-foreground">
                  QuantumMint is completely public and accessible to everyone. All AI modules, dashboards, and features 
                  are available without login requirements. <span className="text-neon-green font-bold">Connect with free Internet Identity</span> to 
                  unlock ICP Ledger integration with standard Account Identifiers (SHA-224 + CRC32), full deposit/withdrawal 
                  functionality, and on-chain validated transactions.
                </p>
                <p className="text-sm text-neon-green font-bold">
                  ✨ No barriers, no restrictions — just pure quantum-powered crypto creation for everyone.
                </p>
                <p className="text-sm text-muted-foreground">
                  Premium features require ICP payment while maintaining free access to basic functionality.
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold font-orbitron text-neon-golden mb-6">Core AI Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ModuleCard
                title="AI Whitepaper Generator"
                description="Generate professional whitepapers with AI-powered content and quantum-styled formatting"
                icon="/assets/generated/ai-whitepaper-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('whitepaper')}
                isPremium={false}
              />

              <ModuleCard
                title="AI Tokenomics Builder"
                description="Create comprehensive tokenomics with distribution charts and vesting schedules"
                icon="/assets/generated/tokenomics-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('tokenomics')}
                isPremium={false}
              />

              <ModuleCard
                title="AI Logo Generator"
                description="Generate cyberpunk golden-styled logos with multiple format exports"
                icon="/assets/generated/memecoin-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('memecoin')}
                isPremium={false}
              />

              <ModuleCard
                title="AI Roadmap Creator"
                description="Build interactive roadmaps with glowing timeline visualizations"
                icon="/assets/generated/roadmap-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('roadmap')}
                isPremium={false}
              />

              <ModuleCard
                title="AI Token Idea Generator"
                description="Generate complete token concepts with name, tokenomics, and roadmap (3 ICP)"
                icon="/assets/generated/ai-token-idea-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('token-idea')}
                isPremium={true}
              />

              <ModuleCard
                title="AI Whitepaper Validator"
                description="Analyze whitepapers with AI-powered risk scoring and suggestions (3 ICP)"
                icon="/assets/generated/ai-validator-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('whitepaper-validator')}
                isPremium={true}
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold font-orbitron text-neon-green mb-6">Next-Generation AI Modules</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ModuleCard
                title="AI Token Economy Simulator"
                description="Predict future token supply, demand, and liquidity scenarios using market simulation"
                icon="/assets/generated/token-economy-simulator-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('token-economy-simulator')}
                isPremium={false}
              />

              <ModuleCard
                title="Self-Adaptive AI Whitepaper Composer"
                description="Continuously improves generated whitepapers by learning from recent blockchain data"
                icon="/assets/generated/adaptive-ai-composer-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('adaptive-whitepaper-composer')}
                isPremium={false}
              />

              <ModuleCard
                title="Neural Branding Forge"
                description="Generates dynamically animated, evolving logos and visual identities tied to project milestones"
                icon="/assets/generated/neural-branding-forge-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('neural-branding-forge')}
                isPremium={false}
              />

              <ModuleCard
                title="Quantum DAO Architect"
                description="Designs governance systems and smart contract blueprints with treasury simulation"
                icon="/assets/generated/quantum-dao-architect-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('quantum-dao-architect')}
                isPremium={false}
              />

              <ModuleCard
                title="AI Compliance Guardian"
                description="Ensures token and whitepaper outputs follow emerging regulations"
                icon="/assets/generated/ai-compliance-guardian-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('ai-compliance-guardian')}
                isPremium={false}
              />

              <ModuleCard
                title="Investor Sentiment Matrix"
                description="Displays predictive investor sentiment analytics through animated neural graphs"
                icon="/assets/generated/investor-sentiment-matrix-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('investor-sentiment-matrix')}
                isPremium={false}
              />

              <ModuleCard
                title="On-Chain Knowledge Graph"
                description="Visualizes relationships between user projects, tokens, and blockchain market structures in 3D"
                icon="/assets/generated/knowledge-graph-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('knowledge-graph')}
                isPremium={false}
              />

              <ModuleCard
                title="AI-Powered NFT Governance Engine"
                description="Converts project ownership or milestones into tokenized governance NFTs"
                icon="/assets/generated/nft-governance-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('nft-governance-engine')}
                isPremium={false}
              />

              <ModuleCard
                title="Quantum Parallel Generator"
                description="Runs multiple AI project ideations concurrently and lets users merge results"
                icon="/assets/generated/parallel-generator-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('quantum-parallel-generator')}
                isPremium={false}
              />

              <ModuleCard
                title="Autonomous Launch Protocol"
                description="Automates the full token launch workflow from generation to simulated deployment"
                icon="/assets/generated/autonomous-launch-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('autonomous-launch-protocol')}
                isPremium={false}
              />
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold font-orbitron text-dark-green mb-6">Management & Tools</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ModuleCard
                title="Export Center"
                description="Centralized hub for all generated content with multiple export formats"
                icon="/assets/generated/export-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('export')}
                isPremium={false}
              />

              <ModuleCard
                title="User Profile"
                description="Manage your profile, ICP Ledger wallet, referrals, and transaction history"
                icon="/assets/generated/holographic-profile-icon-transparent.dim_64x64.png"
                onClick={() => onNavigate('profile')}
                isPremium={false}
              />
            </div>
          </div>
        </div>

        <div className="text-center space-y-4">
          <p className="text-lg text-muted-foreground">
            Don't miss the future — build yours now
          </p>
          <div className="flex items-center justify-center gap-4">
            <a 
              href="https://x.com/Quantummint3517?t=78lto4cp7VUF2wFIY9ZO3Q&s=08" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-golden hover:text-neon-green transition-colors"
            >
              Twitter/X
            </a>
            <span className="text-muted-foreground">•</span>
            <a 
              href="https://t.me/Quantummint72" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-neon-golden hover:text-neon-green transition-colors"
            >
              Telegram
            </a>
            <span className="text-muted-foreground">•</span>
            <button 
              onClick={() => onNavigate('about')}
              className="text-neon-golden hover:text-neon-green transition-colors"
            >
              About
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
