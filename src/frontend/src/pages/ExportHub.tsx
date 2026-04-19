import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Coins,
  Download,
  FileText,
  Lock,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetAllMemeCoins,
  useGetAllTokenomics,
  useGetAllWhitepapers,
} from "../hooks/useQueries";

interface ExportHubProps {
  onBack: () => void;
}

export default function ExportHub({ onBack }: ExportHubProps) {
  const { data: whitepapers = [], isLoading: loadingWhitepapers } =
    useGetAllWhitepapers();
  const { data: tokenomics = [], isLoading: loadingTokenomics } =
    useGetAllTokenomics();
  const { data: memeCoins = [], isLoading: loadingMemeCoins } =
    useGetAllMemeCoins();

  const handleExport = (type: string, _id: string, premium: boolean) => {
    toast.success(`Exporting ${type} (${premium ? "Premium" : "Standard"})...`);
    // Simulated export functionality
  };

  const handleBatchExport = (premium: boolean) => {
    toast.success(`Creating ${premium ? "Premium" : "Standard"} ZIP bundle...`);
    // Simulated batch export functionality
  };

  const isLoading = loadingWhitepapers || loadingTokenomics || loadingMemeCoins;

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

      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">
            Export Hub
          </h1>
          <p className="text-muted-foreground">
            Combine and compress all your outputs into downloadable packages
          </p>
          <div className="flex gap-4 justify-center">
            <Badge className="bg-cyan/20 text-cyan border-cyan/50">
              1.2 ICP Standard ZIP
            </Badge>
            <Badge className="bg-magenta/20 text-magenta border-magenta/50">
              2.5 ICP Premium ZIP
            </Badge>
          </div>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold font-orbitron text-cyan">
                Batch Export
              </h3>
              <div className="flex gap-2">
                <Button
                  onClick={() => handleBatchExport(false)}
                  className="bg-gradient-to-r from-cyan to-blue-500 hover:shadow-neon-cyan transition-all duration-300 animate-pulse"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Standard (1.2 ICP)
                </Button>
                <Button
                  onClick={() => handleBatchExport(true)}
                  className="bg-gradient-to-r from-magenta to-purple-600 hover:shadow-neon-magenta transition-all duration-300 animate-pulse"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Download Premium (2.5 ICP)
                </Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Export all your generated content in one compressed ZIP file.
              Premium includes enhanced formatting and additional assets.
            </p>
          </div>
        </Card>

        <Tabs defaultValue="whitepapers" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-card/50 border border-cyan/30">
            <TabsTrigger
              value="whitepapers"
              className="data-[state=active]:bg-cyan/20 data-[state=active]:text-cyan"
            >
              <FileText className="w-4 h-4 mr-2" />
              Whitepapers
            </TabsTrigger>
            <TabsTrigger
              value="tokenomics"
              className="data-[state=active]:bg-cyan/20 data-[state=active]:text-cyan"
            >
              <Coins className="w-4 h-4 mr-2" />
              Tokenomics
            </TabsTrigger>
            <TabsTrigger
              value="tokens"
              className="data-[state=active]:bg-cyan/20 data-[state=active]:text-cyan"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Tokens
            </TabsTrigger>
          </TabsList>

          <TabsContent value="whitepapers" className="space-y-4 mt-6">
            {isLoading ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  Loading whitepapers...
                </p>
              </Card>
            ) : whitepapers.length === 0 ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  No whitepapers generated yet
                </p>
              </Card>
            ) : (
              whitepapers.map((whitepaper) => (
                <Card
                  key={whitepaper.id}
                  className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30 hover:border-cyan transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="text-lg font-bold font-orbitron text-cyan">
                          {whitepaper.projectName}
                        </h4>
                        {whitepaper.isPremium && (
                          <Badge className="bg-gold/20 text-gold">
                            Premium
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Token: {whitepaper.tokenSymbol}
                      </p>
                    </div>
                    <Button
                      onClick={() =>
                        handleExport(
                          "whitepaper",
                          whitepaper.id,
                          whitepaper.isPremium,
                        )
                      }
                      className="bg-gradient-to-r from-cyan to-magenta hover:shadow-neon-cyan"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="tokenomics" className="space-y-4 mt-6">
            {isLoading ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  Loading tokenomics...
                </p>
              </Card>
            ) : tokenomics.length === 0 ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  No tokenomics generated yet
                </p>
              </Card>
            ) : (
              tokenomics.map((token) => (
                <Card
                  key={token.id}
                  className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30 hover:border-cyan transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold font-orbitron text-cyan">
                        {token.projectName}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        Supply: {token.totalSupply.toString()} | Decimals:{" "}
                        {token.decimals.toString()}
                      </p>
                    </div>
                    <Button
                      onClick={() =>
                        handleExport("tokenomics", token.id, false)
                      }
                      className="bg-gradient-to-r from-cyan to-magenta hover:shadow-neon-cyan"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export PDF
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="tokens" className="space-y-4 mt-6">
            {isLoading ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  Loading tokens...
                </p>
              </Card>
            ) : memeCoins.length === 0 ? (
              <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
                <p className="text-center text-muted-foreground">
                  No tokens generated yet
                </p>
              </Card>
            ) : (
              memeCoins.map((coin) => (
                <Card
                  key={coin.id}
                  className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30 hover:border-cyan transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={`data:image/svg+xml;base64,${btoa(coin.logoSvg)}`}
                        alt={`${coin.suggestedName} logo`}
                        className="w-16 h-16 rounded-full shadow-neon-cyan"
                      />
                      <div className="space-y-2">
                        <h4 className="text-lg font-bold font-orbitron text-cyan">
                          {coin.suggestedName}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Theme: {coin.theme}
                        </p>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleExport("token", coin.id, false)}
                      className="bg-gradient-to-r from-cyan to-magenta hover:shadow-neon-cyan"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export SVG
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
