import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  Copy,
  ExternalLink,
  FileText,
  HelpCircle,
  Link,
  Shield,
  Volume2,
  VolumeX,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";

interface SettingsProps {
  onBack: () => void;
}

export default function Settings({ onBack }: SettingsProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [officialReferralLink, setOfficialReferralLink] = useState("");
  const { actor } = useActor();

  const officialWallet1 =
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
  const officialWallet2 =
    "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";

  useEffect(() => {
    const fetchOfficialReferralLink = async () => {
      if (!actor) return;
      try {
        const link = await actor.getOfficialReferralLink();
        setOfficialReferralLink(link);
      } catch (error) {
        console.error("Failed to fetch official referral link:", error);
      }
    };
    fetchOfficialReferralLink();
  }, [actor]);

  const handleCopyOfficialLink = () => {
    if (officialReferralLink) {
      navigator.clipboard.writeText(officialReferralLink);
      toast.success("Official referral link copied!");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Button
        onClick={onBack}
        variant="ghost"
        className="mb-6 text-cyan hover:text-magenta transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Privacy policy, terms, and app preferences
          </p>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-orbitron text-cyan">
              App Preferences
            </h3>

            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-cyan/20">
              <div className="flex items-center gap-3">
                {soundEnabled ? (
                  <Volume2 className="w-5 h-5 text-cyan" />
                ) : (
                  <VolumeX className="w-5 h-5 text-muted-foreground" />
                )}
                <div>
                  <Label
                    htmlFor="sound-toggle"
                    className="text-foreground font-medium cursor-pointer"
                  >
                    Background Sound
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Enable ambient futuristic sounds
                  </p>
                </div>
              </div>
              <Switch
                id="sound-toggle"
                checked={soundEnabled}
                onCheckedChange={setSoundEnabled}
              />
            </div>
          </div>
        </Card>

        {officialReferralLink && (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-gold/30 shadow-neon-gold">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Link className="w-5 h-5 text-gold" />
                <h3 className="text-xl font-bold font-orbitron text-gold">
                  Official QuantumMint Referral Link
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Share the official QuantumMint referral link for public
                promotion and marketing campaigns
              </p>
              <div className="flex gap-2">
                <div className="flex-1 p-3 bg-background/50 rounded-lg border border-gold/20 font-mono text-sm text-foreground truncate">
                  {officialReferralLink}
                </div>
                <Button
                  onClick={handleCopyOfficialLink}
                  variant="outline"
                  className="border-gold/30 hover:border-gold hover:bg-gold/10"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gold">
                Use this link for official QuantumMint marketing materials and
                public campaigns
              </p>
            </div>
          </Card>
        )}

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-gold/30 shadow-neon-gold">
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-orbitron text-gold">
              How to Pay with ICP
            </h3>

            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start border-gold/30 hover:border-gold hover:bg-gold/10"
                >
                  <HelpCircle className="w-5 h-5 mr-3 text-gold" />
                  Payment Guide
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-gold/30 max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-orbitron text-gold">
                    How to Pay with ICP
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Complete guide to using ICP for QuantumMint services
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 text-sm text-foreground">
                  <section>
                    <h4 className="font-bold text-gold mb-2 flex items-center gap-2">
                      <Wallet className="w-4 h-4" />
                      Step 1: Connect Your Wallet
                    </h4>
                    <p className="text-muted-foreground">
                      Click "Connect Wallet" in the header to authenticate with
                      Internet Identity. Your ICP wallet address will be
                      automatically generated upon first login.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Step 2: Deposit ICP
                    </h4>
                    <p className="text-muted-foreground mb-3">
                      Navigate to your User Profile and send ICP from any
                      exchange or standard ICP wallet to one of the official
                      QuantumMint deposit addresses:
                    </p>
                    <div className="space-y-3">
                      <div className="p-3 bg-background/50 rounded border border-cyan/20">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs text-cyan font-bold">
                            Official Wallet 1:
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              navigator.clipboard.writeText(officialWallet1);
                              toast.success("Wallet address copied!");
                            }}
                            className="h-6 px-2 text-xs"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs font-mono text-foreground break-all">
                          {officialWallet1}
                        </p>
                      </div>
                      <div className="p-3 bg-background/50 rounded border border-magenta/20">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs text-magenta font-bold">
                            Official Wallet 2:
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              navigator.clipboard.writeText(officialWallet2);
                              toast.success("Wallet address copied!");
                            }}
                            className="h-6 px-2 text-xs"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs font-mono text-foreground break-all">
                          {officialWallet2}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 p-3 bg-gold/10 rounded border border-gold/20">
                      <p className="text-xs text-gold font-medium mb-1">
                        Deposit Instructions:
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>
                          • Send ICP from any exchange (Coinbase, Binance, etc.)
                          or ICP wallet
                        </li>
                        <li>• Use standard ICP blockchain transfer methods</li>
                        <li>• Minimum deposit: 0.1 ICP</li>
                        <li>
                          • Deposits are credited after 1-2 blockchain
                          confirmations
                        </li>
                        <li>• Network fee: ~0.0001 ICP (paid by sender)</li>
                      </ul>
                    </div>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Step 3: Use Services
                    </h4>
                    <p className="text-muted-foreground">
                      Each QuantumMint service will automatically deduct the
                      required ICP amount from your balance when you generate
                      content. Prices are displayed in ICP on each module card.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Transaction Fees
                    </h4>
                    <p className="text-muted-foreground">
                      A configurable transaction fee (default 0.001 ICP) is
                      applied to deposits, withdrawals, and feature unlocks.
                      This fee covers blockchain transaction costs.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Payment Routing
                    </h4>
                    <p className="text-muted-foreground">
                      All service payments are automatically split 50/50 and
                      sent to the two official QuantumMint wallets on the ICP
                      blockchain. Payment routing is automated and transparent
                      on the blockchain. All deposits, payments, and service
                      fees are automatically routed to these official wallets.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Premium Admin Account
                    </h4>
                    <p className="text-muted-foreground">
                      The CEO (app owner) has a premium admin account that is
                      automatically recognized by the system, allowing free
                      access to all standard and premium features (bypass ICP
                      and blockchain fees).
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">
                      Unlock Premium Features
                    </h4>
                    <p className="text-muted-foreground">
                      Premium features require additional ICP payment. Once
                      payment is verified on the blockchain, your downloadable
                      content will be unlocked immediately.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-gold mb-2">Withdrawals</h4>
                    <p className="text-muted-foreground">
                      You can request withdrawals of unused ICP from your
                      QuantumMint wallet through the User Profile page.
                      Withdrawals are processed manually and may take 1-2
                      business days to complete.
                    </p>
                  </section>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30">
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-orbitron text-magenta">
              Legal & Privacy
            </h3>

            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start border-cyan/30 hover:border-cyan hover:bg-cyan/10"
                >
                  <Shield className="w-5 h-5 mr-3 text-cyan" />
                  Privacy Policy
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-cyan/30 max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-orbitron text-cyan">
                    Privacy Policy
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Last updated: January 2025
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 text-sm text-foreground">
                  <section>
                    <h4 className="font-bold text-cyan mb-2">
                      Data Minimalism
                    </h4>
                    <p className="text-muted-foreground">
                      QuantumMint V4 collects only essential data required for
                      app functionality. We store your user profile name, ICP
                      wallet address, referral information, and generated
                      project data on the Internet Computer blockchain.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-cyan mb-2">
                      Wallet & Authentication
                    </h4>
                    <p className="text-muted-foreground">
                      Your wallet keys are managed through Internet Identity and
                      never stored on our servers. Client-side wallet key
                      generation ensures you have full control of your funds. We
                      do not have access to your private keys.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-cyan mb-2">Data Storage</h4>
                    <p className="text-muted-foreground">
                      All generated content (whitepapers, tokenomics, logos,
                      roadmaps) is stored on-chain and associated with your
                      principal ID. You have full control over your data and can
                      export or delete it at any time.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-cyan mb-2">
                      ICP Blockchain Integration
                    </h4>
                    <p className="text-muted-foreground">
                      All payment transactions are recorded on the Internet
                      Computer blockchain for transparency and security.
                      Transaction records include wallet addresses, amounts, and
                      timestamps but no personal identifying information.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-cyan mb-2">
                      Third-Party Services
                    </h4>
                    <p className="text-muted-foreground">
                      We do not share your data with third parties. All
                      processing happens on the Internet Computer blockchain.
                      Payment distribution to QuantumMint wallets is automated
                      and transparent. We never sell your data.
                    </p>
                  </section>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start border-magenta/30 hover:border-magenta hover:bg-magenta/10"
                >
                  <FileText className="w-5 h-5 mr-3 text-magenta" />
                  Terms & Ownership
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-magenta/30 max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-orbitron text-magenta">
                    Terms & Ownership
                  </DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Last updated: January 2025
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 text-sm text-foreground">
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      Content Ownership
                    </h4>
                    <p className="text-muted-foreground">
                      You own all content generated through QuantumMint V4,
                      including whitepapers, tokenomics models, logos, and
                      roadmaps. You are free to use, modify, and distribute your
                      generated content without restriction.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      Platform Rights
                    </h4>
                    <p className="text-muted-foreground">
                      QuantumMint retains ownership of the generation engine, AI
                      algorithms, and platform infrastructure. You may not
                      reverse-engineer or replicate our AI generation systems.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      Payment Terms
                    </h4>
                    <p className="text-muted-foreground">
                      All payments are processed in ICP tokens on the Internet
                      Computer blockchain. Payments are non-refundable once
                      content is generated and delivered. Transaction fees are
                      clearly displayed before each payment.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      ICP Wallet Terms
                    </h4>
                    <p className="text-muted-foreground">
                      Your ICP wallet is automatically generated upon first
                      login. You are responsible for maintaining access to your
                      Internet Identity credentials. QuantumMint cannot recover
                      lost wallet access or funds.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      Service Availability
                    </h4>
                    <p className="text-muted-foreground">
                      We strive to maintain 99.9% uptime but cannot guarantee
                      uninterrupted service. The platform is provided "as is"
                      without warranties. ICP blockchain transactions are
                      subject to network conditions.
                    </p>
                  </section>
                  <section>
                    <h4 className="font-bold text-magenta mb-2">
                      Acceptable Use
                    </h4>
                    <p className="text-muted-foreground">
                      You agree not to use QuantumMint for illegal activities,
                      scams, or fraudulent projects. We reserve the right to
                      terminate accounts that violate these terms. All generated
                      content must comply with applicable laws and regulations.
                    </p>
                  </section>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </Card>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-gold/30">
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-orbitron text-gold">
              About QuantumMint V4
            </h3>
            <p className="text-muted-foreground">
              QuantumMint V4 is a next-level AI-powered crypto project builder
              fully integrated with the ICP Blockchain. Create professional
              whitepapers, tokenomics models, roadmaps, and branding assets with
              cutting-edge AI technology and seamless ICP payment integration.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              <span>Version 4.0.0</span>
              <span>•</span>
              <span>Built on Internet Computer</span>
              <span>•</span>
              <span>ICP Blockchain Integrated</span>
              <span>•</span>
              <span>© 2025 QuantumMint</span>
            </div>
            <div className="pt-4 border-t border-gold/20">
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
        </Card>
      </div>
    </div>
  );
}
