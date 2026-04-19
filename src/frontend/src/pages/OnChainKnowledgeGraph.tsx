import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Activity,
  ArrowLeft,
  Circle,
  Download,
  GitBranch,
  Network,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateKnowledgeGraph,
  useGetAllKnowledgeGraphs,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
  size: number;
}
interface GraphEdge {
  from: string;
  to: string;
}

export default function OnChainKnowledgeGraph({ onBack }: Props) {
  const [projectName, setProjectName] = useState("");
  const [category, setCategory] = useState("DeFi");
  const [isGenerating, setIsGenerating] = useState(false);
  const [nodes, setNodes] = useState<GraphNode[]>([]);
  const [edges, setEdges] = useState<GraphEdge[]>([]);
  const { mutateAsync: createGraph } = useCreateKnowledgeGraph();
  const { data: graphs = [] } = useGetAllKnowledgeGraphs();

  const CATEGORIES = [
    "DeFi",
    "GameFi",
    "NFT Platform",
    "Layer 2",
    "AI Protocol",
    "Cross-chain Bridge",
  ];
  const COLORS = [
    "#00FFE0",
    "#FFD700",
    "#FF00FF",
    "#32CD32",
    "#FF4500",
    "#8800FF",
  ];

  const generate = async () => {
    if (!projectName) {
      toast.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setNodes([]);
    setEdges([]);
    try {
      await new Promise((r) => setTimeout(r, 2000));
      const centerX = 200;
      const centerY = 180;
      const generatedNodes: GraphNode[] = [
        {
          id: "center",
          label: projectName,
          x: centerX,
          y: centerY,
          color: "#FFD700",
          size: 16,
        },
        {
          id: "defi",
          label: "DeFi Ecosystem",
          x: 80,
          y: 80,
          color: "#00FFE0",
          size: 10,
        },
        {
          id: "nft",
          label: "NFT Market",
          x: 320,
          y: 80,
          color: "#FF00FF",
          size: 10,
        },
        {
          id: "chain",
          label: "ICP Chain",
          x: 80,
          y: 280,
          color: "#32CD32",
          size: 10,
        },
        {
          id: "dao",
          label: "DAO Governance",
          x: 320,
          y: 280,
          color: "#FF4500",
          size: 10,
        },
        {
          id: "comp1",
          label: "Uniswap",
          x: 30,
          y: 150,
          color: "#00FFE0",
          size: 7,
        },
        {
          id: "comp2",
          label: "Aave",
          x: 110,
          y: 30,
          color: "#00FFE0",
          size: 7,
        },
        {
          id: "comp3",
          label: "OpenSea",
          x: 370,
          y: 150,
          color: "#FF00FF",
          size: 7,
        },
      ];
      const generatedEdges: GraphEdge[] = [
        { from: "center", to: "defi" },
        { from: "center", to: "nft" },
        { from: "center", to: "chain" },
        { from: "center", to: "dao" },
        { from: "defi", to: "comp1" },
        { from: "defi", to: "comp2" },
        { from: "nft", to: "comp3" },
      ];
      setNodes(generatedNodes);
      setEdges(generatedEdges);
      await createGraph({
        projectName,
        category,
        nodes: JSON.stringify(generatedNodes),
        edges: JSON.stringify(generatedEdges),
      } as Record<string, unknown>);
      toast.success("Knowledge graph generated!");
    } catch {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-5xl"
      data-ocid="knowledge_graph.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-neon-golden hover:glow-text-golden mb-8 transition-colors"
        data-ocid="knowledge_graph.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-neon-golden/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-golden">
          <Network className="w-8 h-8 text-neon-golden" />
        </div>
        <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/40 mb-3 px-3 py-1">
          5D QUANTUM
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron glow-text-golden mb-3">
          On-Chain Knowledge Graph
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Connects your project data to a visual blockchain intelligence network
          showing market positioning, competitor overlaps, and ecosystem
          relationships.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 holographic-card border-neon-golden/30 space-y-4 md:col-span-1">
          <h2 className="text-xl font-bold font-orbitron text-neon-golden">
            Graph Parameters
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Name *
              </Label>
              <Input
                data-ocid="knowledge_graph.name_input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. QuantumDEX"
                className="bg-card/50 border-neon-golden/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Category
              </Label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCategory(c)}
                    className={`px-2 py-1 rounded text-xs border transition-all ${category === c ? "border-neon-golden bg-neon-golden/20 text-neon-golden" : "border-neon-golden/20 text-muted-foreground hover:border-neon-golden/40"}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <Button
            type="button"
            data-ocid="knowledge_graph.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Mapping
                Network...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" /> Generate Graph (3 ICP)
              </>
            )}
          </Button>
          <p className="text-xs text-muted-foreground">
            Graphs created:{" "}
            <span className="text-neon-golden font-bold">{graphs.length}</span>
          </p>
        </Card>

        <Card
          className="p-4 holographic-card border-neon-golden/30 md:col-span-2 min-h-[360px] relative overflow-hidden"
          data-ocid="knowledge_graph.canvas_target"
        >
          {nodes.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full text-center p-8"
              data-ocid="knowledge_graph.empty_state"
            >
              <Network className="w-16 h-16 text-neon-golden/30 mb-4" />
              <p className="text-muted-foreground text-sm">
                Generate a knowledge graph to visualize your project's ecosystem
                positioning
              </p>
            </div>
          ) : (
            <svg
              viewBox="0 0 400 360"
              className="w-full h-full"
              role="img"
              aria-label={`Knowledge graph for ${projectName}`}
            >
              <title>{projectName} Knowledge Graph</title>
              <defs>
                {COLORS.map((c) => (
                  <filter key={c} id={`glow-${c.slice(1)}`}>
                    <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                ))}
              </defs>
              {edges.map((e) => {
                const from = nodes.find((n) => n.id === e.from);
                const to = nodes.find((n) => n.id === e.to);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${e.from}-${e.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke="rgba(255,215,0,0.3)"
                    strokeWidth="1"
                  />
                );
              })}
              {nodes.map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={n.size + 4}
                    fill={n.color}
                    opacity="0.1"
                  />
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={n.size}
                    fill={n.color}
                    filter={`url(#glow-${n.color.slice(1)})`}
                    opacity="0.9"
                  />
                  <text
                    x={n.x}
                    y={n.y + n.size + 12}
                    textAnchor="middle"
                    fontSize="9"
                    fill={n.color}
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </Card>
      </div>

      {nodes.length > 0 && (
        <Card
          className="p-4 holographic-card border-neon-golden/30 flex items-center justify-between"
          data-ocid="knowledge_graph.success_state"
        >
          <div className="flex items-center gap-4">
            <GitBranch className="w-5 h-5 text-neon-golden" />
            <div>
              <p className="text-sm font-bold text-neon-golden">
                {nodes.length} nodes · {edges.length} connections mapped
              </p>
              <p className="text-xs text-muted-foreground">
                Category: {category}
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="border-neon-golden/40 text-neon-golden"
            data-ocid="knowledge_graph.download_button"
          >
            <Download className="w-4 h-4 mr-2" /> Export SVG
          </Button>
        </Card>
      )}
    </div>
  );
}
