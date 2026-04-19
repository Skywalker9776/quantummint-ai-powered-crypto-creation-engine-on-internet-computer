import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, Rocket, Sparkles, UserPlus } from "lucide-react";
import { useEffect, useState } from "react";
import type { Page } from "../App";
import { useActor } from "../hooks/useActor";

interface ReferralLandingProps {
  referrerUsername: string;
  onNavigate: (page: Page) => void;
}

export default function ReferralLanding({
  referrerUsername,
  onNavigate,
}: ReferralLandingProps) {
  const { actor } = useActor();
  const [referrerInfo, setReferrerInfo] = useState<{
    name: string;
    referralLink: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReferrerInfo = async () => {
      if (!actor) return;

      try {
        const info = await actor.getReferrerInfo(referrerUsername);
        setReferrerInfo(info);
      } catch (error) {
        console.error("Failed to fetch referrer info:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReferrerInfo();
  }, [actor, referrerUsername]);

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Referral Badge */}
        <div className="text-center space-y-6">
          <Badge className="bg-gradient-to-r from-gold to-magenta text-background font-bold px-6 py-3 text-base animate-pulse shadow-neon-gold">
            <UserPlus className="w-5 h-5 mr-2 inline" />
            You've Been Invited!
          </Badge>

          {loading ? (
            <div className="space-y-4">
              <Skeleton className="h-12 w-96 mx-auto" />
              <Skeleton className="h-6 w-64 mx-auto" />
            </div>
          ) : referrerInfo ? (
            <div className="space-y-4">
              <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan via-magenta to-gold animate-gradient">
                Referred by {referrerInfo.name}
              </h1>
              <p className="text-xl text-muted-foreground">
                Join QuantumMint V4 and start building your crypto future with
                AI & ICP Blockchain
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan via-magenta to-gold animate-gradient">
                Join QuantumMint V4
              </h1>
              <p className="text-xl text-muted-foreground">
                Build your crypto future with AI & ICP Blockchain
              </p>
            </div>
          )}
        </div>

        {/* Brand Animation */}
        <Card className="p-12 bg-gradient-to-r from-cyan/10 via-magenta/10 to-gold/10 backdrop-blur-sm border-cyan/30 shadow-neon-cyan">
          <div className="text-center space-y-8">
            <img
              src="/assets/generated/quantummint-v4-logo-transparent.dim_200x200.png"
              alt="QuantumMint V4"
              className="w-32 h-32 mx-auto drop-shadow-neon-cyan animate-pulse"
            />
            <div className="space-y-4">
              <h2 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">
                QuantumMint V4
              </h2>
              <p className="text-lg text-magenta font-medium">
                Mint Your Crypto Future with AI & ICP Blockchain
              </p>
            </div>
          </div>
        </Card>

        {/* Features Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30 text-center hover:border-cyan transition-all hover:shadow-neon-cyan">
            <Sparkles className="w-12 h-12 mx-auto text-cyan mb-4" />
            <h3 className="font-bold text-cyan mb-2">AI-Powered Tools</h3>
            <p className="text-sm text-muted-foreground">
              Generate whitepapers, logos, and tokenomics with advanced AI
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30 text-center hover:border-magenta transition-all hover:shadow-neon-magenta">
            <Rocket className="w-12 h-12 mx-auto text-magenta mb-4" />
            <h3 className="font-bold text-magenta mb-2">ICP Blockchain</h3>
            <p className="text-sm text-muted-foreground">
              Secure payments and transparent transactions on Internet Computer
            </p>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm border-gold/30 text-center hover:border-gold transition-all hover:shadow-neon-gold">
            <UserPlus className="w-12 h-12 mx-auto text-gold mb-4" />
            <h3 className="font-bold text-gold mb-2">Referral Rewards</h3>
            <p className="text-sm text-muted-foreground">
              Earn rewards by inviting others to join QuantumMint
            </p>
          </Card>
        </div>

        {/* CTA */}
        <div className="text-center space-y-6">
          <Button
            onClick={() => onNavigate("dashboard")}
            className="bg-gradient-to-r from-cyan to-magenta text-white font-bold px-12 py-6 text-xl rounded-full hover:shadow-neon-cyan transition-all duration-300 hover:scale-105"
          >
            <Sparkles className="w-6 h-6 mr-3" />
            Join QuantumMint V4
          </Button>
          <p className="text-sm text-muted-foreground">
            Connect your wallet with Internet Identity to get started
          </p>
        </div>

        {/* Official Website Link */}
        <div className="text-center">
          <a
            href="https://quantummint.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-cyan hover:text-magenta transition-colors font-medium"
          >
            Visit Official QuantumMint Website
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
