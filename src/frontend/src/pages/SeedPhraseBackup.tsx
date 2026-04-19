import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Copy, RefreshCw, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface SeedPhraseBackupProps {
  onBack: () => void;
}

const WORD_LIST = [
  "abandon",
  "ability",
  "able",
  "about",
  "above",
  "absent",
  "absorb",
  "abstract",
  "absurd",
  "abuse",
  "access",
  "accident",
  "account",
  "accuse",
  "achieve",
  "acid",
  "acoustic",
  "acquire",
  "across",
  "act",
  "action",
  "actor",
  "actress",
  "actual",
  "adapt",
  "add",
  "addict",
  "address",
  "adjust",
  "admit",
  "adult",
  "advance",
  "advice",
  "aerobic",
  "afford",
  "afraid",
  "again",
  "age",
  "agent",
  "agree",
  "ahead",
  "aim",
  "air",
  "airport",
  "aisle",
  "alarm",
  "album",
  "alcohol",
  "alert",
  "alien",
  "all",
  "alley",
  "allow",
  "almost",
  "alone",
  "alpha",
  "already",
  "also",
  "alter",
  "always",
  "amateur",
  "amazing",
  "among",
  "amount",
  "amused",
  "analyst",
  "anchor",
  "ancient",
  "anger",
  "angle",
  "angry",
  "animal",
  "ankle",
  "announce",
  "annual",
  "another",
  "answer",
  "antenna",
  "antique",
  "anxiety",
  "any",
  "apart",
  "apology",
  "appear",
  "apple",
  "approve",
  "april",
  "arch",
  "arctic",
  "area",
  "arena",
  "argue",
  "arm",
  "armed",
  "armor",
  "army",
  "around",
  "arrange",
  "arrest",
  "arrive",
  "arrow",
  "art",
  "artefact",
  "artist",
  "artwork",
  "ask",
  "aspect",
  "assault",
  "asset",
  "assist",
  "assume",
  "asthma",
  "athlete",
  "atom",
  "attack",
  "attend",
  "attitude",
  "attract",
  "auction",
  "audit",
  "august",
  "aunt",
  "author",
  "auto",
  "autumn",
  "average",
  "avocado",
  "avoid",
  "awake",
  "aware",
  "away",
  "awesome",
  "awful",
  "awkward",
  "axis",
  "baby",
  "bachelor",
  "bacon",
  "badge",
  "bag",
  "balance",
  "balcony",
  "ball",
  "bamboo",
  "banana",
  "banner",
  "bar",
  "barely",
  "bargain",
  "barrel",
  "base",
  "basic",
  "basket",
  "battle",
  "beach",
  "bean",
  "beauty",
  "because",
  "become",
  "beef",
  "before",
  "begin",
  "behave",
  "behind",
  "believe",
  "below",
  "belt",
  "bench",
  "benefit",
  "best",
  "betray",
  "better",
  "between",
  "beyond",
  "bicycle",
  "bid",
  "bike",
  "bind",
  "biology",
  "bird",
  "birth",
  "bitter",
  "black",
  "blade",
  "blame",
  "blanket",
  "blast",
  "bleak",
  "bless",
  "blind",
  "blood",
  "blossom",
  "blouse",
  "blue",
  "blur",
  "blush",
  "board",
  "boat",
  "body",
  "boil",
];

export default function SeedPhraseBackup({ onBack }: SeedPhraseBackupProps) {
  const [seedPhrase, setSeedPhrase] = useState<string[]>([]);
  const [isGenerated, setIsGenerated] = useState(false);

  const generateSeedPhrase = () => {
    const crypto = window.crypto || (window as any).msCrypto;
    const words: string[] = [];

    for (let i = 0; i < 12; i++) {
      const randomIndex =
        crypto.getRandomValues(new Uint32Array(1))[0] % WORD_LIST.length;
      words.push(WORD_LIST[randomIndex]);
    }

    setSeedPhrase(words);
    setIsGenerated(true);
    toast.success("Seed phrase generated securely!");
  };

  const copySeedPhrase = () => {
    navigator.clipboard.writeText(seedPhrase.join(" "));
    toast.success("Seed phrase copied to clipboard!");
  };

  const resetSeedPhrase = () => {
    setSeedPhrase([]);
    setIsGenerated(false);
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Button
        onClick={onBack}
        variant="ghost"
        className="mb-6 text-neon-golden hover:text-neon-green transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green">
            Seed Phrase Backup Tool
          </h1>
          <p className="text-muted-foreground">
            Generate a secure 12-word seed phrase for your crypto wallet
          </p>
        </div>

        <Card className="p-6 bg-destructive/10 backdrop-blur-sm border-destructive/50">
          <div className="flex items-start gap-4">
            <Shield className="w-6 h-6 text-destructive shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="font-bold text-destructive text-lg">
                Security Warning
              </h3>
              <ul className="text-sm text-foreground space-y-1 list-disc list-inside">
                <li>Never share your seed phrase with anyone</li>
                <li>Never store it online or in digital form</li>
                <li>Write it down on paper and store it securely</li>
                <li>
                  This tool generates phrases client-side only - nothing is sent
                  to any server
                </li>
                <li>Anyone with your seed phrase can access your funds</li>
              </ul>
            </div>
          </div>
        </Card>

        {!isGenerated ? (
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-golden/30">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <Shield className="w-24 h-24 text-neon-golden drop-shadow-neon-golden" />
              </div>
              <p className="text-muted-foreground">
                Click the button below to generate a cryptographically secure
                12-word seed phrase
              </p>
              <Button
                onClick={generateSeedPhrase}
                className="bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold hover:shadow-neon-golden transition-all duration-300"
              >
                <Shield className="w-4 h-4 mr-2" />
                Generate Seed Phrase
              </Button>
            </div>
          </Card>
        ) : (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-green/30">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-orbitron text-neon-green">
                  Your Seed Phrase
                </h3>
                <div className="flex gap-2">
                  <Button
                    onClick={copySeedPhrase}
                    size="sm"
                    variant="outline"
                    className="border-neon-golden/30 text-neon-golden hover:bg-neon-golden/10"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <Button
                    onClick={resetSeedPhrase}
                    size="sm"
                    variant="outline"
                    className="border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan/10"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Generate New
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {seedPhrase.map((word, index) => (
                  <div
                    key={word}
                    className="bg-background/50 p-4 rounded-lg border border-neon-golden/20 hover:border-neon-cyan/50 transition-colors"
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      Word {index + 1}
                    </div>
                    <div className="text-lg font-bold text-neon-golden font-mono">
                      {word}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-neon-golden/10 border border-neon-golden/30 rounded-lg p-4">
                <p className="text-sm text-foreground">
                  <strong className="text-neon-golden">Important:</strong> Write
                  down these words in order and store them in a safe place. This
                  is the only way to recover your wallet if you lose access.
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
