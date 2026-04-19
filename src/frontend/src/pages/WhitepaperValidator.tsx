import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Crown,
  Download,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateWhitepaperValidation } from "../hooks/useQueries";

interface WhitepaperValidatorProps {
  onBack: () => void;
}

export default function WhitepaperValidator({
  onBack,
}: WhitepaperValidatorProps) {
  const [projectName, setProjectName] = useState("");
  const [whitepaperContent, setWhitepaperContent] = useState("");
  const [isPremium, setIsPremium] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [validationResult, setValidationResult] = useState<{
    riskScore: number;
    suggestions: string;
    rewrittenSections: string;
    reportPdf: string;
  } | null>(null);

  const createValidation = useCreateWhitepaperValidation();

  const handleGenerate = async () => {
    if (!projectName.trim() || !whitepaperContent.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate AI analysis
      await new Promise((resolve) => setTimeout(resolve, 3000));

      // Mock AI validation result
      const riskScore = Math.floor(Math.random() * 40) + 60; // 60-100 range
      const suggestions = `Analysis for ${projectName}:\n\n1. Tokenomics Structure: ${riskScore > 80 ? "Excellent" : "Needs improvement"}\n2. Technical Feasibility: ${riskScore > 75 ? "Strong" : "Moderate"}\n3. Roadmap Clarity: ${riskScore > 85 ? "Clear and detailed" : "Could be more specific"}\n4. Team Transparency: ${riskScore > 70 ? "Well documented" : "Requires more detail"}`;

      const rewrittenSections = isPremium
        ? `Rewritten Introduction:\n\n${projectName} represents a revolutionary approach to blockchain technology, combining innovative tokenomics with sustainable growth mechanisms...\n\nEnhanced Tokenomics Section:\n\nOur token distribution model ensures long-term sustainability through carefully balanced allocation...`
        : "Premium feature - Upgrade to access rewritten sections";

      const reportPdf = isPremium ? "mock-pdf-data-base64" : "";

      setValidationResult({
        riskScore,
        suggestions,
        rewrittenSections,
        reportPdf,
      });

      // Save to backend
      await createValidation.mutateAsync({
        projectName,
        whitepaperContent,
        riskScore: BigInt(riskScore),
        suggestions,
        rewrittenSections,
        reportPdf,
        isPremium,
      });

      toast.success("Whitepaper validation completed!");
    } catch (error) {
      console.error("Validation error:", error);
      toast.error("Failed to validate whitepaper");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadReport = () => {
    if (!isPremium) {
      toast.error("Premium feature - Upgrade to download full report");
      return;
    }
    toast.success("Downloading PDF report...");
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-gold";
    return "text-destructive";
  };

  const getRiskLabel = (score: number) => {
    if (score >= 80) return "Low Risk";
    if (score >= 60) return "Moderate Risk";
    return "High Risk";
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-cyan hover:text-magenta transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <Badge className="bg-gradient-to-r from-gold to-magenta text-background font-bold px-4 py-2 shadow-neon-gold">
            <Crown className="w-4 h-4 mr-2 inline" />
            Premium Module
          </Badge>
        </div>

        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-gold via-magenta to-cyan animate-gradient">
            AI Crypto Whitepaper Validator
          </h1>
          <p className="text-muted-foreground text-lg">
            Analyze and validate your whitepaper with AI-powered risk assessment
          </p>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-gold/30 shadow-neon-gold">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="projectName" className="text-gold font-bold">
                Project Name *
              </Label>
              <Input
                id="projectName"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Enter your project name"
                className="bg-background/50 border-gold/30 focus:border-gold"
                disabled={isGenerating}
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="whitepaperContent"
                className="text-gold font-bold"
              >
                Whitepaper Content *
              </Label>
              <Textarea
                id="whitepaperContent"
                value={whitepaperContent}
                onChange={(e) => setWhitepaperContent(e.target.value)}
                placeholder="Paste your whitepaper content here for AI analysis..."
                className="bg-background/50 border-gold/30 focus:border-gold min-h-[200px]"
                disabled={isGenerating}
              />
            </div>

            <div className="flex items-center gap-4 p-4 bg-gold/10 border border-gold/30 rounded-lg">
              <input
                type="checkbox"
                id="premium"
                checked={isPremium}
                onChange={(e) => setIsPremium(e.target.checked)}
                className="w-5 h-5 accent-gold"
                disabled={isGenerating}
              />
              <Label
                htmlFor="premium"
                className="text-gold font-bold cursor-pointer"
              >
                Premium Analysis (3 ICP) - Full report with rewritten sections
                and PDF download
              </Label>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={
                isGenerating || !projectName.trim() || !whitepaperContent.trim()
              }
              className="w-full bg-gradient-to-r from-gold to-magenta text-background font-bold py-6 text-lg rounded-full hover:shadow-neon-gold transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Whitepaper...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Validate Whitepaper
                </>
              )}
            </Button>
          </div>
        </Card>

        {validationResult && (
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-cyan/30 shadow-neon-cyan space-y-6">
            <div className="text-center space-y-4">
              <h2 className="text-2xl font-bold font-orbitron text-cyan">
                Validation Results
              </h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Risk Score:</span>
                  <span
                    className={`text-2xl font-bold ${getRiskColor(validationResult.riskScore)}`}
                  >
                    {validationResult.riskScore}/100
                  </span>
                </div>
                <Progress value={validationResult.riskScore} className="h-3" />
                <div className="flex items-center justify-center gap-2">
                  {validationResult.riskScore >= 80 ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-gold" />
                  )}
                  <span
                    className={`font-bold ${getRiskColor(validationResult.riskScore)}`}
                  >
                    {getRiskLabel(validationResult.riskScore)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-magenta mb-2">
                  AI Suggestions:
                </h3>
                <div className="bg-background/50 p-4 rounded-lg border border-magenta/30">
                  <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                    {validationResult.suggestions}
                  </pre>
                </div>
              </div>

              {isPremium && (
                <div>
                  <h3 className="text-lg font-bold text-gold mb-2">
                    Rewritten Sections:
                  </h3>
                  <div className="bg-background/50 p-4 rounded-lg border border-gold/30">
                    <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                      {validationResult.rewrittenSections}
                    </pre>
                  </div>
                </div>
              )}

              {!isPremium && (
                <div className="p-4 bg-gold/10 border border-gold/30 rounded-lg text-center">
                  <p className="text-gold font-bold">
                    <Crown className="w-4 h-4 mr-2 inline" />
                    Upgrade to Premium (3 ICP) for full report with rewritten
                    sections and PDF download
                  </p>
                </div>
              )}

              {isPremium && (
                <Button
                  onClick={handleDownloadReport}
                  className="w-full bg-gradient-to-r from-cyan to-magenta text-white font-bold py-4 rounded-full hover:shadow-neon-cyan transition-all duration-300"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Full PDF Report
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
