import { c as createLucideIcon, r as reactExports, v as useCreateKnowledgeGraph, w as useGetAllKnowledgeGraphs, j as jsxRuntimeExports, A as ArrowLeft, N as Network, B as Badge, b as Card, L as Label, I as Input, d as Button, Z as Zap, D as Download, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "6", x2: "6", y1: "3", y2: "15", key: "17qcm7" }],
  ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M18 9a9 9 0 0 1-9 9", key: "n2h4wq" }]
];
const GitBranch = createLucideIcon("git-branch", __iconNode);
function OnChainKnowledgeGraph({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [category, setCategory] = reactExports.useState("DeFi");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [nodes, setNodes] = reactExports.useState([]);
  const [edges, setEdges] = reactExports.useState([]);
  const { mutateAsync: createGraph } = useCreateKnowledgeGraph();
  const { data: graphs = [] } = useGetAllKnowledgeGraphs();
  const CATEGORIES = [
    "DeFi",
    "GameFi",
    "NFT Platform",
    "Layer 2",
    "AI Protocol",
    "Cross-chain Bridge"
  ];
  const COLORS = [
    "#00FFE0",
    "#FFD700",
    "#FF00FF",
    "#32CD32",
    "#FF4500",
    "#8800FF"
  ];
  const generate = async () => {
    if (!projectName) {
      ue.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setNodes([]);
    setEdges([]);
    try {
      await new Promise((r) => setTimeout(r, 2e3));
      const centerX = 200;
      const centerY = 180;
      const generatedNodes = [
        {
          id: "center",
          label: projectName,
          x: centerX,
          y: centerY,
          color: "#FFD700",
          size: 16
        },
        {
          id: "defi",
          label: "DeFi Ecosystem",
          x: 80,
          y: 80,
          color: "#00FFE0",
          size: 10
        },
        {
          id: "nft",
          label: "NFT Market",
          x: 320,
          y: 80,
          color: "#FF00FF",
          size: 10
        },
        {
          id: "chain",
          label: "ICP Chain",
          x: 80,
          y: 280,
          color: "#32CD32",
          size: 10
        },
        {
          id: "dao",
          label: "DAO Governance",
          x: 320,
          y: 280,
          color: "#FF4500",
          size: 10
        },
        {
          id: "comp1",
          label: "Uniswap",
          x: 30,
          y: 150,
          color: "#00FFE0",
          size: 7
        },
        {
          id: "comp2",
          label: "Aave",
          x: 110,
          y: 30,
          color: "#00FFE0",
          size: 7
        },
        {
          id: "comp3",
          label: "OpenSea",
          x: 370,
          y: 150,
          color: "#FF00FF",
          size: 7
        }
      ];
      const generatedEdges = [
        { from: "center", to: "defi" },
        { from: "center", to: "nft" },
        { from: "center", to: "chain" },
        { from: "center", to: "dao" },
        { from: "defi", to: "comp1" },
        { from: "defi", to: "comp2" },
        { from: "nft", to: "comp3" }
      ];
      setNodes(generatedNodes);
      setEdges(generatedEdges);
      await createGraph({
        projectName,
        category,
        nodes: JSON.stringify(generatedNodes),
        edges: JSON.stringify(generatedEdges)
      });
      ue.success("Knowledge graph generated!");
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-5xl",
      "data-ocid": "knowledge_graph.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-golden hover:glow-text-golden mb-8 transition-colors",
            "data-ocid": "knowledge_graph.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-golden/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-golden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "w-8 h-8 text-neon-golden" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-golden/20 text-neon-golden border-neon-golden/40 mb-3 px-3 py-1", children: "5D QUANTUM" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-golden mb-3", children: "On-Chain Knowledge Graph" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Connects your project data to a visual blockchain intelligence network showing market positioning, competitor overlaps, and ecosystem relationships." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-golden/30 space-y-4 md:col-span-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-golden", children: "Graph Parameters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "knowledge_graph.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumDEX",
                    className: "bg-card/50 border-neon-golden/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Category" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: CATEGORIES.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setCategory(c),
                    className: `px-2 py-1 rounded text-xs border transition-all ${category === c ? "border-neon-golden bg-neon-golden/20 text-neon-golden" : "border-neon-golden/20 text-muted-foreground hover:border-neon-golden/40"}`,
                    children: c
                  },
                  c
                )) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "knowledge_graph.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Mapping Network..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Generate Graph (3 ICP)"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Graphs created:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-golden font-bold", children: graphs.length })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Card,
            {
              className: "p-4 holographic-card border-neon-golden/30 md:col-span-2 min-h-[360px] relative overflow-hidden",
              "data-ocid": "knowledge_graph.canvas_target",
              children: nodes.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center justify-center h-full text-center p-8",
                  "data-ocid": "knowledge_graph.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "w-16 h-16 text-neon-golden/30 mb-4" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Generate a knowledge graph to visualize your project's ecosystem positioning" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  viewBox: "0 0 400 360",
                  className: "w-full h-full",
                  role: "img",
                  "aria-label": `Knowledge graph for ${projectName}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("title", { children: [
                      projectName,
                      " Knowledge Graph"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: COLORS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("filter", { id: `glow-${c.slice(1)}`, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("feGaussianBlur", { stdDeviation: "3", result: "coloredBlur" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("feMerge", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "coloredBlur" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("feMergeNode", { in: "SourceGraphic" })
                      ] })
                    ] }, c)) }),
                    edges.map((e) => {
                      const from = nodes.find((n) => n.id === e.from);
                      const to = nodes.find((n) => n.id === e.to);
                      if (!from || !to) return null;
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "line",
                        {
                          x1: from.x,
                          y1: from.y,
                          x2: to.x,
                          y2: to.y,
                          stroke: "rgba(255,215,0,0.3)",
                          strokeWidth: "1"
                        },
                        `${e.from}-${e.to}`
                      );
                    }),
                    nodes.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("g", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: n.x,
                          cy: n.y,
                          r: n.size + 4,
                          fill: n.color,
                          opacity: "0.1"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "circle",
                        {
                          cx: n.x,
                          cy: n.y,
                          r: n.size,
                          fill: n.color,
                          filter: `url(#glow-${n.color.slice(1)})`,
                          opacity: "0.9"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "text",
                        {
                          x: n.x,
                          y: n.y + n.size + 12,
                          textAnchor: "middle",
                          fontSize: "9",
                          fill: n.color,
                          fontFamily: "monospace",
                          fontWeight: "bold",
                          children: n.label
                        }
                      )
                    ] }, n.id))
                  ]
                }
              )
            }
          )
        ] }),
        nodes.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-4 holographic-card border-neon-golden/30 flex items-center justify-between",
            "data-ocid": "knowledge_graph.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(GitBranch, { className: "w-5 h-5 text-neon-golden" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-neon-golden", children: [
                    nodes.length,
                    " nodes · ",
                    edges.length,
                    " connections mapped"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                    "Category: ",
                    category
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  size: "sm",
                  variant: "outline",
                  className: "border-neon-golden/40 text-neon-golden",
                  "data-ocid": "knowledge_graph.download_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                    " Export SVG"
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  OnChainKnowledgeGraph as default
};
