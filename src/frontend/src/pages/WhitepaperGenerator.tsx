import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, FileText, Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateWhitepaper } from "../hooks/useQueries";

interface WhitepaperGeneratorProps {
  onBack: () => void;
}

export default function WhitepaperGenerator({
  onBack,
}: WhitepaperGeneratorProps) {
  const [formData, setFormData] = useState({
    projectName: "",
    tokenSymbol: "",
    purpose: "",
    utility: "",
    roadmap: "",
    teamDetails: "",
  });
  const [generatedContent, setGeneratedContent] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const createWhitepaper = useCreateWhitepaper();

  const handleGenerate = async (premium: boolean) => {
    if (!formData.projectName || !formData.tokenSymbol) {
      toast.error("Please fill in at least project name and token symbol");
      return;
    }

    setIsPremium(premium);
    setIsGenerating(true);

    // Simulate AI generation with delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const content = `
# ${formData.projectName} Whitepaper
${premium ? "## Premium Edition - Enhanced AI Generation" : "## Standard Edition"}

## Executive Summary
${formData.projectName} (${formData.tokenSymbol}) is a revolutionary blockchain project designed to ${formData.purpose || "transform the digital economy"}.

## Project Overview
${formData.purpose || "Our mission is to create a decentralized ecosystem that empowers users and developers alike."}

## Token Utility
${formData.utility || `The ${formData.tokenSymbol} token serves as the primary medium of exchange within our ecosystem, enabling governance, staking, and access to premium features.`}

## Roadmap
${formData.roadmap || "Q1 2025: Platform Launch\nQ2 2025: Community Growth\nQ3 2025: Partnership Expansion\nQ4 2025: Global Adoption"}

## Team
${formData.teamDetails || "Our team consists of experienced blockchain developers, crypto enthusiasts, and industry veterans committed to building the future of decentralized finance."}

${
  premium
    ? `
## Advanced Market Analysis
Our comprehensive market research indicates strong potential for growth in the decentralized finance sector, with projected adoption rates increasing by 300% over the next 24 months.

## Technical Architecture
Built on cutting-edge blockchain technology with advanced smart contract capabilities, ensuring security, scalability, and interoperability.

## Tokenomics Deep Dive
Detailed economic modeling demonstrates sustainable token value appreciation through carefully designed supply mechanisms and utility integration.
`
    : ""
}

## Conclusion
${formData.projectName} represents the next generation of blockchain innovation. Join us in building the future.
    `.trim();

    setGeneratedContent(content);
    setIsGenerating(false);
    toast.success(
      `${premium ? "Premium" : "Standard"} whitepaper generated successfully!`,
    );
  };

  const handleSave = async () => {
    if (!generatedContent) {
      toast.error("Please generate content first");
      return;
    }

    try {
      await createWhitepaper.mutateAsync({
        ...formData,
        content: generatedContent,
        isPremium,
      });
      toast.success("Whitepaper saved successfully!");
      setFormData({
        projectName: "",
        tokenSymbol: "",
        purpose: "",
        utility: "",
        roadmap: "",
        teamDetails: "",
      });
      setGeneratedContent("");
    } catch (error) {
      toast.error("Failed to save whitepaper");
      console.error(error);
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
            AI Whitepaper Generator
          </h1>
          <p className="text-muted-foreground">
            Create professional whitepapers with AI-powered content generation
          </p>
          <div className="flex gap-4 justify-center">
            <Badge className="bg-cyan/20 text-cyan border-cyan/50">
              1 ICP Standard
            </Badge>
            <Badge className="bg-magenta/20 text-magenta border-magenta/50">
              2 ICP Premium
            </Badge>
          </div>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="projectName" className="text-foreground">
                  Project Name *
                </Label>
                <Input
                  id="projectName"
                  value={formData.projectName}
                  onChange={(e) =>
                    setFormData({ ...formData, projectName: e.target.value })
                  }
                  placeholder="e.g., QuantumChain"
                  className="bg-background/50 border-cyan/30 focus:border-cyan"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tokenSymbol" className="text-foreground">
                  Token Symbol *
                </Label>
                <Input
                  id="tokenSymbol"
                  value={formData.tokenSymbol}
                  onChange={(e) =>
                    setFormData({ ...formData, tokenSymbol: e.target.value })
                  }
                  placeholder="e.g., QTC"
                  className="bg-background/50 border-cyan/30 focus:border-cyan"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="purpose" className="text-foreground">
                Project Purpose
              </Label>
              <Textarea
                id="purpose"
                value={formData.purpose}
                onChange={(e) =>
                  setFormData({ ...formData, purpose: e.target.value })
                }
                placeholder="Describe the main purpose of your project..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="utility" className="text-foreground">
                Token Utility
              </Label>
              <Textarea
                id="utility"
                value={formData.utility}
                onChange={(e) =>
                  setFormData({ ...formData, utility: e.target.value })
                }
                placeholder="Explain how your token will be used..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="roadmap" className="text-foreground">
                Roadmap Dates
              </Label>
              <Textarea
                id="roadmap"
                value={formData.roadmap}
                onChange={(e) =>
                  setFormData({ ...formData, roadmap: e.target.value })
                }
                placeholder="Outline your project milestones..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="teamDetails" className="text-foreground">
                Team Info
              </Label>
              <Textarea
                id="teamDetails"
                value={formData.teamDetails}
                onChange={(e) =>
                  setFormData({ ...formData, teamDetails: e.target.value })
                }
                placeholder="Introduce your team members..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => handleGenerate(false)}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-cyan to-blue-500 hover:shadow-neon-cyan transition-all duration-300"
              >
                {isGenerating && !isPremium ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Minting your crypto future...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Standard (1 ICP)
                  </>
                )}
              </Button>
              <Button
                onClick={() => handleGenerate(true)}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-magenta to-purple-600 hover:shadow-neon-magenta transition-all duration-300 animate-pulse"
              >
                {isGenerating && isPremium ? (
                  <>
                    <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                    Minting your crypto future...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Generate Premium (2 ICP)
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {generatedContent && (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-orbitron text-magenta flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Generated Whitepaper{" "}
                  {isPremium && (
                    <Badge className="bg-gold/20 text-gold">Premium</Badge>
                  )}
                </h3>
                <Button
                  onClick={handleSave}
                  disabled={createWhitepaper.isPending}
                  className="bg-gradient-to-r from-gold to-magenta hover:shadow-neon-gold animate-pulse"
                >
                  {createWhitepaper.isPending ? "Saving..." : "Save Whitepaper"}
                </Button>
              </div>
              <div className="prose prose-invert max-w-none">
                <pre className="whitespace-pre-wrap text-sm text-foreground bg-background/50 p-4 rounded-lg border border-cyan/20">
                  {generatedContent}
                </pre>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
