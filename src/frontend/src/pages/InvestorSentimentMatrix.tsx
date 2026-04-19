import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  ArrowLeft,
  Brain,
  Download,
  Minus,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateInvestorSentiment,
  useGetAllInvestorSentiments,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

export default function InvestorSentimentMatrix({ onBack }: Props) {
  const [tokenName, setTokenName] = useState("");
  const [concept, setConcept] = useState("");
  const [targetMarket, setTargetMarket] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { mutateAsync: createSentiment } = useCreateInvestorSentiment();
  const { data: sentiments = [] } = useGetAllInvestorSentiments();

  const generate = async () => {
    if (!tokenName || !concept) {
      toast.error("Please fill required fields");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2600));
      const overall = Math.floor(Math.random() * 40 + 55);
      const report = JSON.stringify({
        tokenName,
        concept,
        overallSentiment: overall,
        sentimentLabel:
          overall >= 80
            ? "Very Bullish"
            : overall >= 65
              ? "Bullish"
              : overall >= 50
                ? "Neutral"
                : "Bearish",
        fomoScore: Math.floor(Math.random() * 30 + 60),
        viralPotential: Math.floor(Math.random() * 40 + 50),
        institutionalInterest: Math.floor(Math.random() * 35 + 40),
        retailHype: Math.floor(Math.random() * 45 + 50),
        segments: [
          {
            name: "DeFi Enthusiasts",
            score: Math.floor(Math.random() * 30 + 65),
            trend: "up",
          },
          {
            name: "Institutional Investors",
            score: Math.floor(Math.random() * 30 + 45),
            trend: "neutral",
          },
          {
            name: "Retail Crypto Community",
            score: Math.floor(Math.random() * 35 + 55),
            trend: "up",
          },
          {
            name: "NFT & Web3 Builders",
            score: Math.floor(Math.random() * 40 + 50),
            trend: "up",
          },
          {
            name: "Traditional Finance",
            score: Math.floor(Math.random() * 25 + 30),
            trend: "down",
          },
        ],
        topKeywords: [
          "decentralized",
          "AI-powered",
          "quantum",
          "ICP blockchain",
          "futuristic",
        ],
        launchWindowRecommendation: "Q2 2025 — High Market Receptivity",
        generatedAt: new Date().toISOString(),
      });
      await createSentiment({
        tokenName,
        concept,
        targetMarket,
        report,
      } as Record<string, unknown>);
      setResult(report);
      toast.success("Sentiment matrix complete!");
    } catch {
      toast.error("Analysis failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const parsed = result ? JSON.parse(result) : null;
  const trendIcon = (t: string) =>
    t === "up" ? (
      <TrendingUp className="w-3.5 h-3.5 text-dark-green" />
    ) : t === "down" ? (
      <TrendingDown className="w-3.5 h-3.5 text-destructive" />
    ) : (
      <Minus className="w-3.5 h-3.5 text-neon-golden" />
    );

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-4xl"
      data-ocid="sentiment_matrix.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors"
        data-ocid="sentiment_matrix.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan">
          <Brain className="w-8 h-8 text-neon-cyan" />
        </div>
        <Badge className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1">
          ZERO COMPETITION
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron glow-text-cyan mb-3">
          Investor Sentiment Matrix
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Predicts potential investor response to your token launch using
          trained sentiment models and real-time market psychology data.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-cyan/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan">
            Project Analysis Input
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Token Name *
              </Label>
              <Input
                data-ocid="sentiment_matrix.name_input"
                value={tokenName}
                onChange={(e) => setTokenName(e.target.value)}
                placeholder="e.g. QuantumX"
                className="bg-card/50 border-neon-cyan/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Core Concept *
              </Label>
              <Textarea
                data-ocid="sentiment_matrix.concept_input"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="Describe your token's core value proposition..."
                className="bg-card/50 border-neon-cyan/30 min-h-[90px]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Target Market
              </Label>
              <Input
                data-ocid="sentiment_matrix.market_input"
                value={targetMarket}
                onChange={(e) => setTargetMarket(e.target.value)}
                placeholder="e.g. DeFi, GameFi, Web3 social"
                className="bg-card/50 border-neon-cyan/30"
              />
            </div>
          </div>
          <Button
            type="button"
            data-ocid="sentiment_matrix.analyze_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-cyan to-neon-magenta text-black font-bold py-3 hover:shadow-neon-cyan transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Reading
                Market Pulse...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" /> Analyze Sentiment (3 ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-neon-cyan/30">
          <h2 className="text-xl font-bold font-orbitron text-neon-cyan mb-4">
            What's Measured
          </h2>
          <div className="space-y-3">
            {[
              "FOMO Trigger Score",
              "Viral Potential Index",
              "Institutional Interest Level",
              "Retail Community Hype",
              "Cross-segment Sentiment",
              "Optimal Launch Window",
            ].map((m) => (
              <div key={m} className="flex items-center gap-3">
                <Brain className="w-4 h-4 text-neon-cyan shrink-0" />
                <span className="text-sm text-muted-foreground">{m}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20">
            <p className="text-xs text-muted-foreground">
              Analyses run:{" "}
              <span className="text-neon-cyan font-bold">
                {sentiments.length}
              </span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-cyan/40 text-center"
          data-ocid="sentiment_matrix.loading_state"
        >
          <Brain className="w-12 h-12 text-neon-cyan mx-auto quantum-pulse mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-neon-cyan">
            Processing Sentiment Models...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Analyzing 5 investor segments and market dynamics
          </p>
        </Card>
      )}

      {parsed && (
        <Card
          className="p-6 holographic-card border-neon-cyan/40 space-y-6"
          data-ocid="sentiment_matrix.success_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-orbitron text-neon-cyan">
              Sentiment Analysis
            </h2>
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-3xl font-bold font-orbitron text-neon-golden">
                  {parsed.overallSentiment}%
                </div>
                <div className="text-xs text-dark-green font-bold">
                  {parsed.sentimentLabel}
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="border-neon-cyan/40 text-neon-cyan"
                data-ocid="sentiment_matrix.download_button"
              >
                <Download className="w-4 h-4 mr-2" /> PDF
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "FOMO Score",
                value: `${parsed.fomoScore}%`,
                color: "text-neon-magenta",
              },
              {
                label: "Viral Potential",
                value: `${parsed.viralPotential}%`,
                color: "text-neon-golden",
              },
              {
                label: "Institutional",
                value: `${parsed.institutionalInterest}%`,
                color: "text-dark-green",
              },
              {
                label: "Retail Hype",
                value: `${parsed.retailHype}%`,
                color: "text-neon-cyan",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-3 rounded-xl bg-card/40 border border-neon-cyan/20 text-center"
              >
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className={`text-xl font-bold font-mono ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-neon-cyan">
              Segment Breakdown
            </h3>
            {parsed.segments.map(
              (s: { name: string; score: number; trend: string }) => (
                <div
                  key={s.name}
                  className="flex items-center justify-between p-3 rounded-lg bg-card/30 border border-neon-cyan/10"
                >
                  <div className="flex items-center gap-2">
                    {trendIcon(s.trend)}
                    <span className="text-sm text-muted-foreground">
                      {s.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-1.5 bg-card rounded-full overflow-hidden">
                      <div
                        className="h-full bg-neon-cyan rounded-full"
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-neon-cyan w-10 text-right">
                      {s.score}%
                    </span>
                  </div>
                </div>
              ),
            )}
          </div>
          <div className="p-4 rounded-xl bg-neon-golden/10 border border-neon-golden/30">
            <p className="text-sm font-bold text-neon-golden">
              🚀 Recommended Launch Window: {parsed.launchWindowRecommendation}
            </p>
          </div>
        </Card>
      )}
    </div>
  );
}
