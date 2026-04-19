import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Lock, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateMemeCoin } from "../hooks/useQueries";

interface MemeCoinGeneratorProps {
  onBack: () => void;
}

export default function MemeCoinGenerator({ onBack }: MemeCoinGeneratorProps) {
  const [theme, setTheme] = useState("");
  const [style, setStyle] = useState("");
  const [generated, setGenerated] = useState<{
    name: string;
    logo: string;
    variations?: string[];
  } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const createMemeCoin = useCreateMemeCoin();

  const generateName = (theme: string): string => {
    const prefixes = [
      "Moon",
      "Doge",
      "Shiba",
      "Pepe",
      "Floki",
      "Baby",
      "Safe",
      "Rocket",
      "Quantum",
      "Cyber",
    ];
    const suffixes = [
      "Coin",
      "Token",
      "Inu",
      "Moon",
      "Mars",
      "Swap",
      "Chain",
      "Verse",
    ];

    if (theme) {
      return `${theme.charAt(0).toUpperCase() + theme.slice(1)}${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
    }

    return `${prefixes[Math.floor(Math.random() * prefixes.length)]}${suffixes[Math.floor(Math.random() * suffixes.length)]}`;
  };

  const generateLogo = (name: string, colorScheme = 0): string => {
    const colorSchemes = [
      ["#00FFE0", "#FF00FF"],
      ["#FF00FF", "#FFD700"],
      ["#FFD700", "#00FFE0"],
      ["#00FFE0", "#0080FF"],
      ["#FF00FF", "#FF0080"],
    ];

    const [color1, color2] = colorSchemes[colorScheme % colorSchemes.length];

    return `
      <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad${colorScheme}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:${color1};stop-opacity:1" />
            <stop offset="100%" style="stop-color:${color2};stop-opacity:1" />
          </linearGradient>
          <filter id="glow${colorScheme}">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <circle cx="100" cy="100" r="90" fill="url(#grad${colorScheme})" filter="url(#glow${colorScheme})" />
        <text x="100" y="120" font-family="Arial, sans-serif" font-size="60" font-weight="bold" text-anchor="middle" fill="#0A0A0F">
          ${name.charAt(0).toUpperCase()}
        </text>
      </svg>
    `;
  };

  const handleGenerate = async (premium: boolean) => {
    if (!theme) {
      toast.error("Please enter a theme");
      return;
    }

    setIsPremium(premium);
    setIsGenerating(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const name = generateName(theme);
    const logo = generateLogo(name, 0);

    const variations = premium
      ? [
          generateLogo(name, 1),
          generateLogo(name, 2),
          generateLogo(name, 3),
          generateLogo(name, 4),
        ]
      : undefined;

    setGenerated({ name, logo, variations });
    setIsGenerating(false);
    toast.success(
      `${premium ? "Premium" : "Standard"} token generated successfully!`,
    );
  };

  const handleSave = async () => {
    if (!generated) {
      toast.error("Please generate a token first");
      return;
    }

    try {
      await createMemeCoin.mutateAsync({
        theme,
        style,
        suggestedName: generated.name,
        logoSvg: generated.logo,
      });
      toast.success("Token saved successfully!");
      setTheme("");
      setStyle("");
      setGenerated(null);
    } catch (error) {
      toast.error("Failed to save token");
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
            Token Name + Logo Generator
          </h1>
          <p className="text-muted-foreground">
            Generate unique names and AI-styled neon SVG logos for your token
          </p>
          <div className="flex gap-4 justify-center">
            <Badge className="bg-cyan/20 text-cyan border-cyan/50">
              0.5 ICP Standard
            </Badge>
            <Badge className="bg-magenta/20 text-magenta border-magenta/50">
              1 ICP Premium (Multi-Variation)
            </Badge>
          </div>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="theme" className="text-foreground">
                Theme *
              </Label>
              <Input
                id="theme"
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                placeholder="e.g., Space, Animal, Food, Tech"
                className="bg-background/50 border-cyan/30 focus:border-cyan"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="style" className="text-foreground">
                Style Preference
              </Label>
              <Input
                id="style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                placeholder="e.g., Futuristic, Cute, Bold, Minimal"
                className="bg-background/50 border-cyan/30 focus:border-cyan"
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
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Standard (0.5 ICP)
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
                    Generating...
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 mr-2" />
                    Generate Premium (1 ICP)
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>

        {generated && (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30 animate-in fade-in duration-500">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-orbitron text-magenta flex items-center gap-2">
                  Generated Token{" "}
                  {isPremium && (
                    <Badge className="bg-gold/20 text-gold">Premium</Badge>
                  )}
                </h3>
                <Button
                  onClick={handleSave}
                  disabled={createMemeCoin.isPending}
                  className="bg-gradient-to-r from-gold to-magenta hover:shadow-neon-gold animate-pulse"
                >
                  {createMemeCoin.isPending ? "Saving..." : "Save Token"}
                </Button>
              </div>

              <div className="flex flex-col items-center gap-6">
                <img
                  src={`data:image/svg+xml;base64,${btoa(generated.logo)}`}
                  alt="Generated token logo"
                  className="w-48 h-48 rounded-full shadow-neon-cyan animate-pulse"
                />
                <div className="text-center">
                  <h4 className="text-3xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">
                    {generated.name}
                  </h4>
                  <p className="text-muted-foreground mt-2">
                    Your new token identity
                  </p>
                </div>
              </div>

              {generated.variations && (
                <div className="space-y-4">
                  <h4 className="text-lg font-bold font-orbitron text-cyan text-center">
                    Premium Variations
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {generated.variations.map((variation, index) => (
                      <img
                        key={variation.slice(0, 40)}
                        src={`data:image/svg+xml;base64,${btoa(variation)}`}
                        alt={`Token variation ${index + 1}`}
                        className="w-full aspect-square rounded-full shadow-neon-magenta hover:scale-110 transition-transform duration-300"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
