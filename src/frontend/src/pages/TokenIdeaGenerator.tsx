import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  BarChart,
  Crown,
  Download,
  FileText,
  Image,
  Map as MapIcon,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateTokenIdea } from "../hooks/useQueries";

interface TokenIdeaGeneratorProps {
  onBack: () => void;
}

export default function TokenIdeaGenerator({
  onBack,
}: TokenIdeaGeneratorProps) {
  const [concept, setConcept] = useState("");
  const [niche, setNiche] = useState("");
  const [theme, setTheme] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedIdea, setGeneratedIdea] = useState<{
    tokenName: string;
    logoSvg: string;
    preliminaryTokenomics: string;
    roadmapOutline: string;
    whitepaperContent: string;
  } | null>(null);

  const createTokenIdea = useCreateTokenIdea();

  const handleGenerate = async () => {
    if (!concept.trim()) {
      toast.error("Please enter a project concept");
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate AI generation
      await new Promise((resolve) => setTimeout(resolve, 4000));

      // Mock AI-generated token idea
      const tokenName = `${concept.split(" ")[0]}Coin`;
      const logoSvg = `<svg width="200" height="200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="80" fill="url(#grad1)"/><defs><linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:rgb(0,255,224);stop-opacity:1" /><stop offset="100%" style="stop-color:rgb(255,0,255);stop-opacity:1" /></linearGradient></defs><text x="100" y="115" font-family="Orbitron" font-size="40" fill="white" text-anchor="middle">${tokenName.substring(0, 3).toUpperCase()}</text></svg>`;

      const preliminaryTokenomics = `Total Supply: 1,000,000,000 ${tokenName}\nDecimals: 18\nInitial Distribution:\n- Public Sale: 40%\n- Team & Advisors: 15%\n- Development: 20%\n- Marketing: 10%\n- Liquidity Pool: 15%\n\nBurn Mechanism: 2% per transaction\nStaking Rewards: 5% APY`;

      const roadmapOutline =
        "Q1 2025: Token Launch & Initial DEX Listing\nQ2 2025: Community Building & Partnerships\nQ3 2025: Platform Development & Beta Release\nQ4 2025: Full Platform Launch & CEX Listings\nQ1 2026: Global Expansion & Advanced Features";

      const whitepaperContent = `# ${tokenName} Whitepaper\n\n## Executive Summary\n${concept} represents a revolutionary approach to blockchain technology...\n\n## Vision & Mission\nOur mission is to transform ${niche || "the industry"} through innovative blockchain solutions...\n\n## Technology\nBuilt on cutting-edge blockchain infrastructure with ${theme || "futuristic"} design principles...\n\n## Tokenomics\n${preliminaryTokenomics}\n\n## Roadmap\n${roadmapOutline}\n\n## Team\nExperienced professionals with backgrounds in blockchain, finance, and technology...`;

      setGeneratedIdea({
        tokenName,
        logoSvg,
        preliminaryTokenomics,
        roadmapOutline,
        whitepaperContent,
      });

      // Save to backend
      await createTokenIdea.mutateAsync({
        concept,
        tokenName,
        logoSvg,
        preliminaryTokenomics,
        roadmapOutline,
        whitepaperContent,
        bundleZip: "mock-zip-data-base64",
      });

      toast.success("Token idea generated successfully!");
    } catch (error) {
      console.error("Generation error:", error);
      toast.error("Failed to generate token idea");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadBundle = () => {
    toast.success("Downloading complete token bundle...");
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
            AI Token Idea Generator & Validator
          </h1>
          <p className="text-muted-foreground text-lg">
            Generate complete token concepts with AI-powered validation
          </p>
          <Badge className="bg-gold/20 text-gold border-gold/50 px-4 py-2">
            3 ICP - Full Generation Package
          </Badge>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-gold/30 shadow-neon-gold">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="concept" className="text-gold font-bold">
                Project Concept *
              </Label>
              <Textarea
                id="concept"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                placeholder="Describe your token concept (e.g., 'A decentralized gaming platform with NFT rewards')"
                className="bg-background/50 border-gold/30 focus:border-gold min-h-[100px]"
                disabled={isGenerating}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="niche" className="text-gold font-bold">
                  Niche/Industry (Optional)
                </Label>
                <Input
                  id="niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  placeholder="e.g., Gaming, DeFi, NFT"
                  className="bg-background/50 border-gold/30 focus:border-gold"
                  disabled={isGenerating}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="theme" className="text-gold font-bold">
                  Theme/Style (Optional)
                </Label>
                <Input
                  id="theme"
                  value={theme}
                  onChange={(e) => setTheme(e.target.value)}
                  placeholder="e.g., Futuristic, Minimalist"
                  className="bg-background/50 border-gold/30 focus:border-gold"
                  disabled={isGenerating}
                />
              </div>
            </div>

            <div className="p-4 bg-gold/10 border border-gold/30 rounded-lg space-y-2">
              <h3 className="text-gold font-bold flex items-center gap-2">
                <Crown className="w-4 h-4" />
                What's Included:
              </h3>
              <ul className="text-sm text-muted-foreground space-y-1 ml-6">
                <li className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-cyan" />
                  Complete whitepaper draft
                </li>
                <li className="flex items-center gap-2">
                  <Image className="w-4 h-4 text-magenta" />
                  AI-generated token logo (SVG)
                </li>
                <li className="flex items-center gap-2">
                  <BarChart className="w-4 h-4 text-gold" />
                  Preliminary tokenomics structure
                </li>
                <li className="flex items-center gap-2">
                  <MapIcon className="w-4 h-4 text-cyan" />
                  Roadmap outline with milestones
                </li>
                <li className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-magenta" />
                  Downloadable PDF/ZIP bundle
                </li>
              </ul>
            </div>

            <Button
              onClick={handleGenerate}
              disabled={isGenerating || !concept.trim()}
              className="w-full bg-gradient-to-r from-gold to-magenta text-background font-bold py-6 text-lg rounded-full hover:shadow-neon-gold transition-all duration-300 hover:scale-105 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  Generating Token Idea...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Complete Token Idea (3 ICP)
                </>
              )}
            </Button>
          </div>
        </Card>

        {generatedIdea && (
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-cyan/30 shadow-neon-cyan space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold font-orbitron text-cyan mb-4">
                Generated Token Idea
              </h2>
              <Badge className="bg-gradient-to-r from-cyan to-magenta text-background font-bold px-4 py-2">
                {generatedIdea.tokenName}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-magenta mb-2 flex items-center gap-2">
                    <Image className="w-5 h-5" />
                    Token Logo
                  </h3>
                  <div className="bg-background/50 p-4 rounded-lg border border-magenta/30 flex items-center justify-center">
                    <img
                      src={`data:image/svg+xml;base64,${btoa(generatedIdea.logoSvg)}`}
                      alt="Generated token logo"
                      className="w-32 h-32"
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gold mb-2 flex items-center gap-2">
                    <BarChart className="w-5 h-5" />
                    Tokenomics
                  </h3>
                  <div className="bg-background/50 p-4 rounded-lg border border-gold/30">
                    <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                      {generatedIdea.preliminaryTokenomics}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-bold text-cyan mb-2 flex items-center gap-2">
                    <MapIcon className="w-5 h-5" />
                    Roadmap Outline
                  </h3>
                  <div className="bg-background/50 p-4 rounded-lg border border-cyan/30">
                    <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                      {generatedIdea.roadmapOutline}
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-magenta mb-2 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Whitepaper Preview
                  </h3>
                  <div className="bg-background/50 p-4 rounded-lg border border-magenta/30 max-h-[200px] overflow-y-auto">
                    <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono">
                      {generatedIdea.whitepaperContent}
                    </pre>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleDownloadBundle}
              className="w-full bg-gradient-to-r from-cyan to-magenta text-white font-bold py-4 rounded-full hover:shadow-neon-cyan transition-all duration-300"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Complete Bundle (PDF + ZIP)
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
