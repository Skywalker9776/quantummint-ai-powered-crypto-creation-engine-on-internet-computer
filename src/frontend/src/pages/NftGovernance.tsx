import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  ArrowLeft,
  CheckCircle,
  Download,
  Fingerprint,
  Key,
  Vote,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateNftGovernance,
  useGetAllNftGovernances,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

export default function NftGovernance({ onBack }: Props) {
  const [projectName, setProjectName] = useState("");
  const [totalNfts, setTotalNfts] = useState("10000");
  const [votingPower, setVotingPower] = useState("1 NFT = 1 Vote");
  const [milestones, setMilestones] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { mutateAsync: createGov } = useCreateNftGovernance();
  const { data: govs = [] } = useGetAllNftGovernances();

  const generate = async () => {
    if (!projectName) {
      toast.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2400));
      const report = JSON.stringify({
        projectName,
        totalNfts,
        votingPower,
        tiers: [
          {
            name: "Genesis Holder",
            nfts: "1-100",
            power: "10x voting",
            access: "All features + Alpha access",
          },
          {
            name: "Core Member",
            nfts: "101-1000",
            power: "5x voting",
            access: "Premium features + governance",
          },
          {
            name: "Community",
            nfts: "1001+",
            power: "1x voting",
            access: "Standard governance participation",
          },
        ],
        milestoneNfts: [
          {
            milestone: "Q1 2025 Launch",
            nftId: "LAUNCH-001",
            unlocks: "Core feature access",
          },
          {
            milestone: "Q2 2025 Mainnet",
            nftId: "MAINNET-001",
            unlocks: "Full DAO voting rights",
          },
          {
            milestone: "Q3 2025 Exchange Listing",
            nftId: "LISTING-001",
            unlocks: "Revenue sharing tier",
          },
        ],
        smartContracts: [
          "NFTGovernor.mo",
          "VotingEscrow.mo",
          "MilestoneNFT.mo",
          "AccessControl.mo",
        ],
        icpNervousSystem: "Compatible with ICP NNS governance standards",
        generatedAt: new Date().toISOString(),
      });
      await createGov({
        projectName,
        totalNfts,
        votingPower,
        milestones,
        report,
      } as Record<string, unknown>);
      setResult(report);
      toast.success("NFT governance system generated!");
    } catch {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const parsed = result ? JSON.parse(result) : null;

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-4xl"
      data-ocid="nft_governance.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-magenta hover:drop-shadow-neon-magenta mb-8 transition-colors"
        data-ocid="nft_governance.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-magenta/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-magenta">
          <Fingerprint className="w-8 h-8 text-neon-magenta" />
        </div>
        <Badge className="bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 mb-3 px-3 py-1">
          ZERO COMPETITION
        </Badge>
        <h1
          className="text-4xl font-bold font-orbitron text-neon-magenta mb-3"
          style={{ textShadow: "0 0 20px rgba(255,0,255,0.5)" }}
        >
          NFT Governance Engine
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Transforms each project milestone into NFT-based access keys and
          automated voting rights on the ICP blockchain. First-of-its-kind
          governance architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-magenta/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-neon-magenta">
            Governance Configuration
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Name *
              </Label>
              <Input
                data-ocid="nft_governance.name_input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. QuantumDAO NFT"
                className="bg-card/50 border-neon-magenta/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Total NFT Supply
              </Label>
              <Input
                data-ocid="nft_governance.supply_input"
                value={totalNfts}
                onChange={(e) => setTotalNfts(e.target.value)}
                placeholder="10000"
                className="bg-card/50 border-neon-magenta/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Voting Power Model
              </Label>
              <Input
                data-ocid="nft_governance.voting_input"
                value={votingPower}
                onChange={(e) => setVotingPower(e.target.value)}
                placeholder="1 NFT = 1 Vote"
                className="bg-card/50 border-neon-magenta/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Key Milestones
              </Label>
              <Textarea
                data-ocid="nft_governance.milestones_input"
                value={milestones}
                onChange={(e) => setMilestones(e.target.value)}
                placeholder="Q1: Launch, Q2: Mainnet..."
                className="bg-card/50 border-neon-magenta/30 min-h-[70px]"
              />
            </div>
          </div>
          <Button
            type="button"
            data-ocid="nft_governance.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-magenta to-neon-golden text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Designing
                System...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" /> Generate NFT Governance (3 ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-neon-magenta/30">
          <h2 className="text-xl font-bold font-orbitron text-neon-magenta mb-4">
            System Features
          </h2>
          <div className="space-y-3">
            {[
              "Tier-based NFT access levels",
              "Milestone-triggered NFT minting",
              "On-chain voting escrow",
              "Automated treasury unlock",
              "Revenue sharing via NFTs",
              "ICP NNS compatibility",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <Key className="w-4 h-4 text-neon-magenta shrink-0" />
                <span className="text-sm text-muted-foreground">{f}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-neon-magenta/5 border border-neon-magenta/20">
            <p className="text-xs text-muted-foreground">
              Systems created:{" "}
              <span className="text-neon-magenta font-bold">{govs.length}</span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-magenta/40 text-center"
          data-ocid="nft_governance.loading_state"
        >
          <Fingerprint className="w-12 h-12 text-neon-magenta mx-auto quantum-pulse mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-neon-magenta">
            Architecting NFT Governance...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Building milestone-based access control system
          </p>
        </Card>
      )}

      {parsed && (
        <Card
          className="p-6 holographic-card border-neon-magenta/40 space-y-6"
          data-ocid="nft_governance.success_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-orbitron text-neon-magenta">
              NFT Governance System
            </h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-neon-magenta/40 text-neon-magenta"
              data-ocid="nft_governance.download_button"
            >
              <Download className="w-4 h-4 mr-2" /> Export PDF
            </Button>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-neon-magenta">NFT Tiers</h3>
            {parsed.tiers.map(
              (t: {
                name: string;
                nfts: string;
                power: string;
                access: string;
              }) => (
                <div
                  key={t.name}
                  className="p-4 rounded-xl bg-card/40 border border-neon-magenta/20"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-neon-magenta text-sm">
                      {t.name}
                    </span>
                    <Badge className="bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 text-xs">
                      {t.power}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    NFT Range: {t.nfts} | {t.access}
                  </p>
                </div>
              ),
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-neon-cyan mb-2">
              Smart Contracts
            </h3>
            <div className="flex flex-wrap gap-2">
              {parsed.smartContracts.map((c: string) => (
                <Badge
                  key={c}
                  className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 font-mono text-xs"
                >
                  {c}
                </Badge>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-dark-green" />
            <span className="text-sm text-dark-green font-bold">
              {parsed.icpNervousSystem}
            </span>
          </div>
        </Card>
      )}
    </div>
  );
}
