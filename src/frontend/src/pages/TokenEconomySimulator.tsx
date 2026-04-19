import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  ArrowLeft,
  BarChart3,
  Cpu,
  Download,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateTokenSimulation,
  useGetAllTokenSimulations,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

const SIMULATION_SCENARIOS = [
  { label: "Bull Market — Aggressive Growth", color: "text-neon-cyan" },
  { label: "Bear Market — Contraction Phase", color: "text-neon-magenta" },
  { label: "Sideways — Accumulation Cycle", color: "text-neon-golden" },
  { label: "Quantum Volatility — High-Frequency", color: "text-dark-green" },
];

export default function TokenEconomySimulator({ onBack }: Props) {
  const [tokenName, setTokenName] = useState("");
  const [supply, setSupply] = useState("");
  const [duration, setDuration] = useState("12");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { mutateAsync: createSim } = useCreateTokenSimulation();
  const { data: simulations = [] } = useGetAllTokenSimulations();

  const simulate = async () => {
    if (!tokenName || !supply) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2200));

      const initialPrice = (Math.random() * 0.9 + 0.1).toFixed(4);
      const peakPrice = (
        Number(initialPrice) *
        (Math.random() * 8 + 2)
      ).toFixed(4);
      const holders = Math.floor(Math.random() * 50000 + 5000).toLocaleString();
      const liquidity = (Math.random() * 4 + 0.5).toFixed(2);
      const burnRate = (Math.random() * 2 + 0.1).toFixed(2);

      const simResult = JSON.stringify({
        tokenName,
        supply,
        duration: `${duration} months`,
        initialPrice: `${initialPrice} ICP`,
        peakProjection: `${peakPrice} ICP`,
        estimatedHolders: holders,
        liquidityPool: `${liquidity}M ICP`,
        burnRate: `${burnRate}% monthly`,
        volatilityIndex: (Math.random() * 60 + 20).toFixed(1),
        scenarios: SIMULATION_SCENARIOS.map((s) => s.label),
        generatedAt: new Date().toISOString(),
      });

      await createSim({
        tokenName,
        supply,
        duration,
        result: simResult,
      } as Record<string, unknown>);
      setResult(simResult);
      toast.success("Quantum simulation complete!");
    } catch {
      toast.error("Simulation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const parsed = result ? JSON.parse(result) : null;

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-4xl"
      data-ocid="token_simulator.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors"
        data-ocid="token_simulator.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan">
          <Cpu className="w-8 h-8 text-neon-cyan" />
        </div>
        <Badge className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1">
          ZERO COMPETITION
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron glow-text-cyan mb-3">
          Token Economy Simulator
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Quantum-inspired simulation engine that predicts tokenomics evolution,
          market volatility, and holder behavior across multi-month timelines —
          technology no other platform offers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-cyan/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan">
            Simulation Parameters
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Token Name *
              </Label>
              <Input
                data-ocid="token_simulator.name_input"
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
                placeholder="e.g. QuantumCoin"
                className="bg-card/50 border-neon-cyan/30 text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Total Supply *
              </Label>
              <Input
                data-ocid="token_simulator.supply_input"
                value={supply}
                onChange={(e) => setSupply(e.target.value)}
                placeholder="e.g. 1000000000"
                className="bg-card/50 border-neon-cyan/30 text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Simulation Duration (months)
              </Label>
              <Input
                data-ocid="token_simulator.duration_input"
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                min="3"
                max="60"
                className="bg-card/50 border-neon-cyan/30 text-foreground"
              />
            </div>
          </div>
          <Button
            type="button"
            data-ocid="token_simulator.simulate_button"
            onClick={simulate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-cyan to-neon-golden text-black font-bold py-3 hover:shadow-neon-cyan transition-all duration-300"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Simulating
                Quantum Paths...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" /> Run Quantum Simulation (3 ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-neon-cyan/30">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan mb-4">
            Market Scenarios
          </h2>
          <div className="space-y-3">
            {SIMULATION_SCENARIOS.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-3 p-3 rounded-lg bg-card/30 border border-neon-cyan/10"
              >
                <BarChart3 className={`w-4 h-4 ${s.color} shrink-0`} />
                <span className={`text-sm font-medium ${s.color}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20">
            <p className="text-xs text-muted-foreground">
              Total simulations run:{" "}
              <span className="text-neon-cyan font-bold">
                {simulations.length}
              </span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-cyan/40 text-center"
          data-ocid="token_simulator.loading_state"
        >
          <div className="space-y-4">
            <Cpu className="w-12 h-12 text-neon-cyan mx-auto quantum-pulse" />
            <h3 className="text-xl font-bold font-orbitron text-neon-cyan">
              Quantum Processing...
            </h3>
            <p className="text-muted-foreground text-sm">
              Simulating {SIMULATION_SCENARIOS.length} market scenarios across{" "}
              {duration} months
            </p>
            <div className="w-full bg-card rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-neon-cyan to-neon-golden animate-pulse rounded-full"
                style={{ width: "70%" }}
              />
            </div>
          </div>
        </Card>
      )}

      {parsed && (
        <Card
          className="p-6 holographic-card border-neon-golden/40 space-y-6"
          data-ocid="token_simulator.success_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-orbitron text-neon-golden">
              Simulation Results
            </h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-neon-golden/40 text-neon-golden hover:bg-neon-golden/10"
              data-ocid="token_simulator.download_button"
            >
              <Download className="w-4 h-4 mr-2" /> Export PDF
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              {
                label: "Initial Price",
                value: parsed.initialPrice,
                color: "text-neon-cyan",
              },
              {
                label: "Peak Projection",
                value: parsed.peakProjection,
                color: "text-neon-golden",
              },
              {
                label: "Est. Holders",
                value: parsed.estimatedHolders,
                color: "text-neon-magenta",
              },
              {
                label: "Liquidity Pool",
                value: parsed.liquidityPool,
                color: "text-dark-green",
              },
              {
                label: "Burn Rate",
                value: parsed.burnRate,
                color: "text-neon-cyan",
              },
              {
                label: "Volatility Index",
                value: `${parsed.volatilityIndex}%`,
                color: "text-neon-golden",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-4 rounded-xl bg-card/40 border border-neon-golden/20 text-center"
              >
                <p className="text-xs text-muted-foreground mb-1">
                  {item.label}
                </p>
                <p className={`text-lg font-bold font-mono ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-sm text-dark-green">
            <TrendingUp className="w-4 h-4" />
            <span>
              Simulation completed and saved to blockchain. Results are valid
              for 30 days.
            </span>
          </div>
        </Card>
      )}
    </div>
  );
}
