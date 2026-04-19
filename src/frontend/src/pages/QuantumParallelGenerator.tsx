import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Activity,
  ArrowLeft,
  Download,
  GitMerge,
  Layers,
  Shuffle,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateParallelProject,
  useGetAllParallelProjects,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

interface ProjectVariant {
  id: string;
  name: string;
  angle: string;
  score: number;
  tokenomics: string;
  uniqueFeature: string;
}

export default function QuantumParallelGenerator({ onBack }: Props) {
  const [concept, setConcept] = useState("");
  const [threads, setThreads] = useState("4");
  const [isGenerating, setIsGenerating] = useState(false);
  const [variants, setVariants] = useState<ProjectVariant[]>([]);
  const [merged, setMerged] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const { mutateAsync: createProject } = useCreateParallelProject();
  const { data: projects = [] } = useGetAllParallelProjects();

  const ANGLES = [
    "DeFi Infrastructure",
    "Community-first DAO",
    "AI-powered Protocol",
    "Cross-chain Bridge",
    "Privacy-focused Layer",
    "GameFi Ecosystem",
  ];
  const FEATURES = [
    "Quantum randomness oracle",
    "Zero-knowledge proofs",
    "AI-driven liquidity pools",
    "Cross-chain atomic swaps",
    "NFT-gated governance",
    "Predictive yield farming",
  ];

  const generate = async () => {
    if (!concept) {
      toast.error("Concept required");
      return;
    }
    setIsGenerating(true);
    setVariants([]);
    setMerged(null);
    setSelected([]);
    try {
      await new Promise((r) => setTimeout(r, 3000));
      const count = Math.min(Number(threads), 6);
      const generated: ProjectVariant[] = Array.from(
        { length: count },
        (_, i) => ({
          id: `v${i + 1}`,
          name: `${concept} ${["Alpha", "Nova", "Prime", "Zero", "Apex", "Core"][i] ?? `V${i + 1}`}`,
          angle: ANGLES[i] ?? ANGLES[0],
          score: Math.floor(Math.random() * 25 + 72),
          tokenomics: `${[1, 5, 10, 21, 100, 1000][i] ?? 1}B supply, ${[2, 3, 5, 8, 10, 15][i] ?? 2}% burn`,
          uniqueFeature: FEATURES[i] ?? FEATURES[0],
        }),
      );
      setVariants(generated);
      await createProject({
        concept,
        threads,
        variants: JSON.stringify(generated),
      } as Record<string, unknown>);
      toast.success(`${count} parallel variants generated!`);
    } catch {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const merge = () => {
    if (selected.length < 2) {
      toast.error("Select at least 2 variants to merge");
      return;
    }
    const chosen = variants.filter((v) => selected.includes(v.id));
    const mergedResult = `${chosen.map((v) => v.name).join(" + ")} — Quantum Merged Project combining: ${chosen.map((v) => v.uniqueFeature).join(", ")}. Optimal tokenomics: ${chosen[0]?.tokenomics ?? ""}.`;
    setMerged(mergedResult);
    toast.success("Quantum merge complete!");
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-5xl"
      data-ocid="parallel_generator.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-golden hover:glow-text-golden mb-8 transition-colors"
        data-ocid="parallel_generator.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-golden/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-golden">
          <Layers className="w-8 h-8 text-neon-golden" />
        </div>
        <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/40 mb-3 px-3 py-1">
          5D QUANTUM
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron glow-text-golden mb-3">
          Quantum Parallel Generator
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Runs multiple AI ideation threads simultaneously for alternate project
          outcomes. Select the best variants and merge them into a single
          optimal masterpiece.
        </p>
      </div>

      <Card className="p-6 holographic-card border-neon-golden/30 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 space-y-2">
            <Label className="text-neon-golden font-bold text-sm">
              Project Concept *
            </Label>
            <Input
              data-ocid="parallel_generator.concept_input"
              value={concept}
              onChange={(e) => setConcept(e.target.value)}
              placeholder="e.g. AI-powered decentralized exchange"
              className="bg-card/50 border-neon-golden/30"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-neon-golden font-bold text-sm">
              Parallel Threads
            </Label>
            <Input
              data-ocid="parallel_generator.threads_input"
              type="number"
              value={threads}
              onChange={(e) => setThreads(e.target.value)}
              min="2"
              max="6"
              className="bg-card/50 border-neon-golden/30"
            />
          </div>
        </div>
        <div className="flex gap-4 mt-5">
          <Button
            type="button"
            data-ocid="parallel_generator.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="flex-1 bg-gradient-to-r from-neon-golden to-neon-magenta text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Running{" "}
                {threads} Parallel Threads...
              </>
            ) : (
              <>
                <Shuffle className="w-4 h-4 mr-2" /> Generate Variants (3 ICP)
              </>
            )}
          </Button>
          {variants.length > 0 && (
            <Button
              type="button"
              data-ocid="parallel_generator.merge_button"
              onClick={merge}
              variant="outline"
              className="border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10 px-6"
            >
              <GitMerge className="w-4 h-4 mr-2" /> Merge Selected (
              {selected.length})
            </Button>
          )}
        </div>
      </Card>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-neon-golden/40 text-center mb-8"
          data-ocid="parallel_generator.loading_state"
        >
          <Layers className="w-12 h-12 text-neon-golden mx-auto quantum-float mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-neon-golden">
            Running {threads} Quantum Threads...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Generating alternate project timelines simultaneously
          </p>
        </Card>
      )}

      {variants.length > 0 && (
        <div
          className="space-y-4 mb-6"
          data-ocid="parallel_generator.success_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-orbitron text-neon-golden">
              Select Variants to Merge
            </h2>
            <p className="text-xs text-muted-foreground">
              Total parallel projects:{" "}
              <span className="text-neon-golden font-bold">
                {projects.length}
              </span>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {variants.map((v) => (
              <button
                key={v.id}
                type="button"
                data-ocid={`parallel_generator.variant.${v.id}`}
                onClick={() => toggleSelect(v.id)}
                className={`p-4 rounded-xl border text-left transition-all ${selected.includes(v.id) ? "border-neon-golden bg-neon-golden/15 shadow-neon-golden" : "border-neon-golden/20 bg-card/30 hover:border-neon-golden/50"}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-neon-golden font-orbitron text-sm">
                    {v.name}
                  </span>
                  <span className="text-sm font-bold text-neon-cyan">
                    {v.score}%
                  </span>
                </div>
                <p className="text-xs text-neon-magenta mb-1">{v.angle}</p>
                <p className="text-xs text-muted-foreground">{v.tokenomics}</p>
                <p className="text-xs text-dark-green mt-1">
                  ✦ {v.uniqueFeature}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {merged && (
        <Card
          className="p-6 holographic-card border-neon-cyan/40 space-y-4"
          data-ocid="parallel_generator.merged_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold font-orbitron text-neon-cyan">
              Quantum Merged Project
            </h2>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-neon-cyan/40 text-neon-cyan"
              data-ocid="parallel_generator.download_button"
            >
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {merged}
          </p>
        </Card>
      )}
    </div>
  );
}
