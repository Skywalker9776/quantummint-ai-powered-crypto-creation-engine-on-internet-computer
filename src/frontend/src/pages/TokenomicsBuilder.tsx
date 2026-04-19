import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Coins, Download, Lock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateTokenomics } from "../hooks/useQueries";

interface TokenomicsBuilderProps {
  onBack: () => void;
}

export default function TokenomicsBuilder({ onBack }: TokenomicsBuilderProps) {
  const [formData, setFormData] = useState({
    projectName: "",
    totalSupply: "",
    decimals: "",
    burnPercentage: "",
    distribution: "",
  });
  const [showPreview, setShowPreview] = useState(false);
  const [isPremium, setIsPremium] = useState(false);

  const createTokenomics = useCreateTokenomics();

  const handleGenerate = (premium: boolean) => {
    if (!formData.projectName || !formData.totalSupply) {
      toast.error("Please fill in at least project name and total supply");
      return;
    }

    setIsPremium(premium);
    setShowPreview(true);
    toast.success(
      `${premium ? "Premium" : "Standard"} tokenomics preview generated!`,
    );
  };

  const handleSave = async () => {
    if (!showPreview) {
      toast.error("Please generate preview first");
      return;
    }

    try {
      await createTokenomics.mutateAsync({
        projectName: formData.projectName,
        totalSupply: BigInt(formData.totalSupply || "0"),
        decimals: BigInt(formData.decimals || "18"),
        burnPercentage: BigInt(formData.burnPercentage || "0"),
        distribution: formData.distribution,
      });
      toast.success("Tokenomics saved successfully!");
      setFormData({
        projectName: "",
        totalSupply: "",
        decimals: "",
        burnPercentage: "",
        distribution: "",
      });
      setShowPreview(false);
    } catch (error) {
      toast.error("Failed to save tokenomics");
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
            Tokenomics Generator
          </h1>
          <p className="text-muted-foreground">
            Design futuristic token economics with animated preview and PDF
            download
          </p>
          <div className="flex gap-4 justify-center">
            <Badge className="bg-cyan/20 text-cyan border-cyan/50">
              0.6 ICP Standard
            </Badge>
            <Badge className="bg-magenta/20 text-magenta border-magenta/50">
              1 ICP Premium
            </Badge>
          </div>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="totalSupply" className="text-foreground">
                  Total Supply *
                </Label>
                <Input
                  id="totalSupply"
                  type="number"
                  value={formData.totalSupply}
                  onChange={(e) =>
                    setFormData({ ...formData, totalSupply: e.target.value })
                  }
                  placeholder="1000000000"
                  className="bg-background/50 border-cyan/30 focus:border-cyan"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="decimals" className="text-foreground">
                  Decimals
                </Label>
                <Input
                  id="decimals"
                  type="number"
                  value={formData.decimals}
                  onChange={(e) =>
                    setFormData({ ...formData, decimals: e.target.value })
                  }
                  placeholder="18"
                  className="bg-background/50 border-cyan/30 focus:border-cyan"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="burnPercentage" className="text-foreground">
                  Burn %
                </Label>
                <Input
                  id="burnPercentage"
                  type="number"
                  value={formData.burnPercentage}
                  onChange={(e) =>
                    setFormData({ ...formData, burnPercentage: e.target.value })
                  }
                  placeholder="5"
                  className="bg-background/50 border-cyan/30 focus:border-cyan"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="distribution" className="text-foreground">
                Allocations / Distribution Details
              </Label>
              <Textarea
                id="distribution"
                value={formData.distribution}
                onChange={(e) =>
                  setFormData({ ...formData, distribution: e.target.value })
                }
                placeholder="e.g., 40% Public Sale, 20% Team, 15% Marketing, 15% Development, 10% Reserve"
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={() => handleGenerate(false)}
                className="w-full bg-gradient-to-r from-cyan to-blue-500 hover:shadow-neon-cyan transition-all duration-300"
              >
                <Coins className="w-4 h-4 mr-2" />
                Generate Standard (0.6 ICP)
              </Button>
              <Button
                onClick={() => handleGenerate(true)}
                className="w-full bg-gradient-to-r from-magenta to-purple-600 hover:shadow-neon-magenta transition-all duration-300 animate-pulse"
              >
                <Lock className="w-4 h-4 mr-2" />
                Generate Premium (1 ICP)
              </Button>
            </div>
          </div>
        </Card>

        {showPreview && (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30 animate-in fade-in duration-500">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-orbitron text-magenta flex items-center gap-2">
                  Tokenomics Overview{" "}
                  {isPremium && (
                    <Badge className="bg-gold/20 text-gold">Premium</Badge>
                  )}
                </h3>
                <div className="flex gap-2">
                  <Button
                    onClick={handleSave}
                    disabled={createTokenomics.isPending}
                    className="bg-gradient-to-r from-gold to-magenta hover:shadow-neon-gold"
                  >
                    {createTokenomics.isPending
                      ? "Saving..."
                      : "Save Tokenomics"}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-cyan text-cyan hover:bg-cyan/10 animate-pulse"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="border-cyan/30">
                    <TableHead className="text-cyan">Parameter</TableHead>
                    <TableHead className="text-cyan">Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-cyan/20 hover:bg-cyan/5 transition-colors">
                    <TableCell className="font-medium">Project Name</TableCell>
                    <TableCell>{formData.projectName}</TableCell>
                  </TableRow>
                  <TableRow className="border-cyan/20 hover:bg-cyan/5 transition-colors">
                    <TableCell className="font-medium">Total Supply</TableCell>
                    <TableCell>
                      {Number(formData.totalSupply).toLocaleString()}
                    </TableCell>
                  </TableRow>
                  <TableRow className="border-cyan/20 hover:bg-cyan/5 transition-colors">
                    <TableCell className="font-medium">Decimals</TableCell>
                    <TableCell>{formData.decimals || "18"}</TableCell>
                  </TableRow>
                  <TableRow className="border-cyan/20 hover:bg-cyan/5 transition-colors">
                    <TableCell className="font-medium">
                      Burn Percentage
                    </TableCell>
                    <TableCell>{formData.burnPercentage || "0"}%</TableCell>
                  </TableRow>
                  <TableRow className="border-cyan/20 hover:bg-cyan/5 transition-colors">
                    <TableCell className="font-medium">Distribution</TableCell>
                    <TableCell className="whitespace-pre-wrap">
                      {formData.distribution || "Not specified"}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
