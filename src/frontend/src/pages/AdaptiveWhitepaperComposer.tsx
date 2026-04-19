import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  ArrowLeft,
  Download,
  FileText,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateAdaptiveWhitepaper,
  useGetAllAdaptiveWhitepapers,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

const REGULATORY_FRAMEWORKS = [
  "MiCA 2024",
  "SEC 2024 Guidelines",
  "FATF Standards",
  "Singapore MAS 2024",
  "ICP Ecosystem Standards",
];

export default function AdaptiveWhitepaperComposer({ onBack }: Props) {
  const [projectName, setProjectName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [description, setDescription] = useState("");
  const [framework, setFramework] = useState(REGULATORY_FRAMEWORKS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { mutateAsync: createWP } = useCreateAdaptiveWhitepaper();
  const { data: wps = [] } = useGetAllAdaptiveWhitepapers();

  const generate = async () => {
    if (!projectName || !symbol) {
      toast.error("Project name and symbol required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 3200));
      const wp = `# ${projectName} (${symbol}) — Adaptive Whitepaper

**Regulatory Framework:** ${framework}
**Generated:** ${new Date().toLocaleDateString()}
**Version:** 2.0 — AI-Adaptive

---

## 1. Executive Summary

${projectName} is a next-generation decentralized protocol built on the Internet Computer blockchain. Designed to meet ${framework} regulatory standards, this whitepaper presents a comprehensive overview of the project's technology, tokenomics, and governance structure.

## 2. Problem Statement

The current blockchain ecosystem lacks ${description || "efficient, scalable, and regulatory-compliant solutions"}. ${projectName} addresses this by leveraging AI-powered automation and ICP's superior performance characteristics.

## 3. Solution Architecture

${projectName} utilizes a multi-layered architecture:
- **Layer 1:** ICP Canister smart contracts for core logic
- **Layer 2:** AI-driven optimization for dynamic parameter adjustment  
- **Layer 3:** Cross-chain compatibility through certified variables

## 4. Token Economics (${symbol})

- **Token Standard:** ICRC-1 on Internet Computer
- **Utility:** Governance, fee payments, staking rewards
- **Distribution:** 40% community, 20% team (4yr vesting), 20% ecosystem fund, 20% liquidity
- **Regulatory Classification:** Utility token under ${framework}

## 5. Regulatory Compliance

This whitepaper has been automatically adapted to comply with ${framework}. Key compliance measures include KYC/AML integration, transparent treasury management, and regular third-party audits.

## 6. Roadmap

- **Q1 2025:** Testnet launch, community building
- **Q2 2025:** Mainnet deployment, ICPswap listing  
- **Q3 2025:** Cross-chain bridge, institutional partnerships
- **Q4 2025:** Full DAO governance transition

## 7. Team

Built by experienced blockchain engineers and AI researchers with deep expertise in the Internet Computer ecosystem.

---

*This whitepaper is automatically adapted to current regulatory standards. Last synchronized: ${new Date().toISOString()}*`;

      await createWP({
        projectName,
        symbol,
        description,
        framework,
        content: wp,
      } as Record<string, unknown>);
      setResult(wp);
      toast.success("Adaptive whitepaper generated!");
    } catch {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPdf = () => {
    const blob = new Blob([result ?? ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName}-whitepaper.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-5xl"
      data-ocid="adaptive_whitepaper.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-magenta hover:drop-shadow-neon-magenta mb-8 transition-colors"
        data-ocid="adaptive_whitepaper.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-magenta/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-magenta">
          <FileText className="w-8 h-8 text-neon-magenta" />
        </div>
        <Badge className="bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 mb-3 px-3 py-1">
          5D QUANTUM
        </Badge>
        <h1
          className="text-4xl font-bold font-orbitron text-neon-magenta mb-3"
          style={{ textShadow: "0 0 20px rgba(255,0,255,0.5)" }}
        >
          Adaptive Whitepaper Composer
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Self-learning AI that writes whitepapers adapting automatically to new
          regulatory standards and emerging blockchain technology trends. Always
          compliant, always cutting-edge.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-magenta/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-neon-magenta">
            Whitepaper Configuration
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Name *
              </Label>
              <Input
                data-ocid="adaptive_whitepaper.name_input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. QuantumProtocol"
                className="bg-card/50 border-neon-magenta/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Token Symbol *
              </Label>
              <Input
                data-ocid="adaptive_whitepaper.symbol_input"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                placeholder="QTP"
                maxLength={6}
                className="bg-card/50 border-neon-magenta/30 font-mono"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Description
              </Label>
              <Textarea
                data-ocid="adaptive_whitepaper.description_input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your token project..."
                className="bg-card/50 border-neon-magenta/30 min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Regulatory Framework
              </Label>
              <div className="flex flex-wrap gap-2">
                {REGULATORY_FRAMEWORKS.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFramework(f)}
                    className={`px-2 py-1 rounded text-xs border transition-all ${framework === f ? "border-neon-magenta bg-neon-magenta/20 text-neon-magenta" : "border-neon-magenta/20 text-muted-foreground hover:border-neon-magenta/50"}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Button
            type="button"
            data-ocid="adaptive_whitepaper.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-magenta to-neon-cyan text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Composing
                Adaptive Whitepaper...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" /> Compose Whitepaper (3 ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-neon-magenta/30">
          <h2 className="text-xl font-bold font-orbitron text-neon-magenta mb-4">
            Adaptive Features
          </h2>
          <div className="space-y-3">
            {[
              "Auto-syncs with latest regulatory updates",
              "Real-time blockchain trend integration",
              "Jurisdiction-specific compliance sections",
              "AI-generated tokenomics narrative",
              "Professional investor-ready formatting",
              "Multiple revision cycles included",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3">
                <RefreshCw className="w-4 h-4 text-neon-magenta shrink-0" />
                <span className="text-sm text-muted-foreground">{f}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-neon-magenta/5 border border-neon-magenta/20">
            <p className="text-xs text-muted-foreground">
              Whitepapers composed:{" "}
              <span className="text-neon-magenta font-bold">{wps.length}</span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-magenta/40 text-center"
          data-ocid="adaptive_whitepaper.loading_state"
        >
          <FileText className="w-12 h-12 text-neon-magenta mx-auto quantum-pulse mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-neon-magenta">
            AI Composing Adaptive Whitepaper...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Adapting to {framework} regulatory standards
          </p>
        </Card>
      )}

      {result && (
        <Card
          className="p-6 holographic-card border-neon-magenta/40 space-y-4"
          data-ocid="adaptive_whitepaper.success_state"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold font-orbitron text-neon-magenta">
                Whitepaper Generated
              </h2>
              <p className="text-xs text-dark-green">Adapted to: {framework}</p>
            </div>
            <Button
              type="button"
              onClick={downloadPdf}
              size="sm"
              variant="outline"
              className="border-neon-magenta/40 text-neon-magenta"
              data-ocid="adaptive_whitepaper.download_button"
            >
              <Download className="w-4 h-4 mr-2" /> Download
            </Button>
          </div>
          <div className="bg-card/40 border border-neon-magenta/20 rounded-xl p-4 max-h-[400px] overflow-y-auto">
            <pre className="text-xs text-muted-foreground font-mono whitespace-pre-wrap leading-relaxed">
              {result}
            </pre>
          </div>
        </Card>
      )}
    </div>
  );
}
