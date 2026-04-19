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
  ChevronRight,
  Download,
  Rocket,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateLaunchProtocol,
  useGetAllLaunchProtocols,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

const LAUNCH_PHASES = [
  {
    phase: "1",
    name: "Token Creation",
    tasks: [
      "Deploy ICP ICRC-1 token",
      "Set total supply & decimals",
      "Configure burn mechanics",
    ],
  },
  {
    phase: "2",
    name: "Validation & Audit",
    tasks: [
      "Smart contract security review",
      "Tokenomics stress test",
      "Community pre-launch review",
    ],
  },
  {
    phase: "3",
    name: "Liquidity Bootstrap",
    tasks: [
      "Create ICPswap liquidity pool",
      "Set initial price range",
      "Lock liquidity 12 months",
    ],
  },
  {
    phase: "4",
    name: "Marketing Automation",
    tasks: [
      "Twitter launch thread",
      "Telegram community blast",
      "Crypto PR distribution",
    ],
  },
  {
    phase: "5",
    name: "Exchange Listing",
    tasks: ["ICPswap listing", "CoinGecko submission", "CoinMarketCap listing"],
  },
];

export default function AutonomousLaunchProtocol({ onBack }: Props) {
  const [projectName, setProjectName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [description, setDescription] = useState("");
  const [launchDate, setLaunchDate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [activePhase, setActivePhase] = useState(0);
  const { mutateAsync: createProtocol } = useCreateLaunchProtocol();
  const { data: protocols = [] } = useGetAllLaunchProtocols();

  const generate = async () => {
    if (!projectName || !symbol) {
      toast.error("Project name and symbol required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2800));
      const report = JSON.stringify({
        projectName,
        symbol,
        estimatedLaunchDate: launchDate || "Q2 2025",
        totalSteps: LAUNCH_PHASES.reduce((acc, p) => acc + p.tasks.length, 0),
        phases: LAUNCH_PHASES,
        icpDeployment: `Token canister will be deployed on ICP mainnet with ${symbol} ticker`,
        estimatedGasCost: "0.001 ICP per transaction",
        adminWallet1:
          "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03",
        adminWallet2:
          "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3",
        generatedAt: new Date().toISOString(),
      });
      await createProtocol({
        projectName,
        symbol,
        description,
        launchDate,
        report,
      } as Record<string, unknown>);
      setResult(report);
      setActivePhase(0);
      toast.success("Launch protocol ready!");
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
      data-ocid="launch_protocol.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors"
        data-ocid="launch_protocol.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan">
          <Rocket className="w-8 h-8 text-neon-cyan" />
        </div>
        <Badge className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1">
          ZERO COMPETITION
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron glow-text-cyan mb-3">
          Autonomous Launch Protocol
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Fully automates token creation, validation, deployment, liquidity
          setup, and marketing pipeline on the ICP blockchain. From concept to
          listing in one protocol.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-cyan/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan">
            Launch Parameters
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Name *
              </Label>
              <Input
                data-ocid="launch_protocol.name_input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. QuantumMint Token"
                className="bg-card/50 border-neon-cyan/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Token Symbol *
              </Label>
              <Input
                data-ocid="launch_protocol.symbol_input"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                placeholder="QMT"
                maxLength={6}
                className="bg-card/50 border-neon-cyan/30 font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Target Launch Date
              </Label>
              <Input
                data-ocid="launch_protocol.date_input"
                type="date"
                value={launchDate}
                onChange={(e) => setLaunchDate(e.target.value)}
                className="bg-card/50 border-neon-cyan/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Description
              </Label>
              <Textarea
                data-ocid="launch_protocol.description_input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief project description..."
                className="bg-card/50 border-neon-cyan/30 min-h-[70px]"
              />
            </div>
          </div>
          <Button
            type="button"
            data-ocid="launch_protocol.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-cyan to-dark-green text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Building
                Protocol...
              </>
            ) : (
              <>
                <Rocket className="w-4 h-4 mr-2" /> Generate Launch Protocol (3
                ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-neon-cyan/30">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan mb-4">
            Protocol Phases
          </h2>
          <div className="space-y-3">
            {LAUNCH_PHASES.map((p) => (
              <div
                key={p.phase}
                className="flex items-center gap-3 p-3 rounded-lg bg-card/30 border border-neon-cyan/10"
              >
                <div className="w-7 h-7 rounded-full bg-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center text-neon-cyan text-xs font-bold shrink-0">
                  {p.phase}
                </div>
                <span className="text-sm text-muted-foreground">{p.name}</span>
                <ChevronRight className="w-3.5 h-3.5 text-neon-cyan/50 ml-auto" />
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20">
            <p className="text-xs text-muted-foreground">
              Protocols launched:{" "}
              <span className="text-neon-cyan font-bold">
                {protocols.length}
              </span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-cyan/40 text-center"
          data-ocid="launch_protocol.loading_state"
        >
          <Rocket className="w-12 h-12 text-neon-cyan mx-auto quantum-float mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-neon-cyan">
            Architecting Launch Protocol...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Generating full token launch pipeline for ICP blockchain
          </p>
        </Card>
      )}

      {parsed && (
        <Card
          className="p-6 holographic-card border-neon-cyan/40 space-y-6"
          data-ocid="launch_protocol.success_state"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold font-orbitron text-neon-cyan">
                Launch Protocol Ready
              </h2>
              <p className="text-sm text-dark-green">
                {parsed.totalSteps} steps · {parsed.estimatedLaunchDate}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-neon-cyan/40 text-neon-cyan"
              data-ocid="launch_protocol.download_button"
            >
              <Download className="w-4 h-4 mr-2" /> Export PDF
            </Button>
          </div>

          <div className="space-y-3">
            {LAUNCH_PHASES.map((p, i) => (
              <button
                key={p.phase}
                type="button"
                data-ocid={`launch_protocol.phase.${p.phase}`}
                onClick={() => setActivePhase(i)}
                className={`w-full p-4 rounded-xl border text-left transition-all ${activePhase === i ? "border-neon-cyan bg-neon-cyan/10" : "border-neon-cyan/20 bg-card/30 hover:border-neon-cyan/40"}`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-7 h-7 rounded-full bg-neon-cyan/20 border border-neon-cyan flex items-center justify-center text-neon-cyan text-xs font-bold">
                    {p.phase}
                  </div>
                  <span className="font-bold text-neon-cyan text-sm">
                    {p.name}
                  </span>
                </div>
                {activePhase === i && (
                  <div className="mt-2 space-y-1.5 pl-10">
                    {p.tasks.map((task) => (
                      <div key={task} className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-dark-green shrink-0" />
                        <span className="text-xs text-muted-foreground">
                          {task}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </button>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
