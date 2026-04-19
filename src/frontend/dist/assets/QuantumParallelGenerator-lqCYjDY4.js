import { c as createLucideIcon, r as reactExports, z as useCreateParallelProject, E as useGetAllParallelProjects, j as jsxRuntimeExports, A as ArrowLeft, G as Layers, B as Badge, b as Card, L as Label, I as Input, d as Button, D as Download, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
];
const GitMerge = createLucideIcon("git-merge", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m18 14 4 4-4 4", key: "10pe0f" }],
  ["path", { d: "m18 2 4 4-4 4", key: "pucp1d" }],
  ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22", key: "1ailkh" }],
  ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2", key: "km57vx" }],
  ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45", key: "os18l9" }]
];
const Shuffle = createLucideIcon("shuffle", __iconNode);
function QuantumParallelGenerator({ onBack }) {
  const [concept, setConcept] = reactExports.useState("");
  const [threads, setThreads] = reactExports.useState("4");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [variants, setVariants] = reactExports.useState([]);
  const [merged, setMerged] = reactExports.useState(null);
  const [selected, setSelected] = reactExports.useState([]);
  const { mutateAsync: createProject } = useCreateParallelProject();
  const { data: projects = [] } = useGetAllParallelProjects();
  const ANGLES = [
    "DeFi Infrastructure",
    "Community-first DAO",
    "AI-powered Protocol",
    "Cross-chain Bridge",
    "Privacy-focused Layer",
    "GameFi Ecosystem"
  ];
  const FEATURES = [
    "Quantum randomness oracle",
    "Zero-knowledge proofs",
    "AI-driven liquidity pools",
    "Cross-chain atomic swaps",
    "NFT-gated governance",
    "Predictive yield farming"
  ];
  const generate = async () => {
    if (!concept) {
      ue.error("Concept required");
      return;
    }
    setIsGenerating(true);
    setVariants([]);
    setMerged(null);
    setSelected([]);
    try {
      await new Promise((r) => setTimeout(r, 3e3));
      const count = Math.min(Number(threads), 6);
      const generated = Array.from(
        { length: count },
        (_, i) => ({
          id: `v${i + 1}`,
          name: `${concept} ${["Alpha", "Nova", "Prime", "Zero", "Apex", "Core"][i] ?? `V${i + 1}`}`,
          angle: ANGLES[i] ?? ANGLES[0],
          score: Math.floor(Math.random() * 25 + 72),
          tokenomics: `${[1, 5, 10, 21, 100, 1e3][i] ?? 1}B supply, ${[2, 3, 5, 8, 10, 15][i] ?? 2}% burn`,
          uniqueFeature: FEATURES[i] ?? FEATURES[0]
        })
      );
      setVariants(generated);
      await createProject({
        concept,
        threads,
        variants: JSON.stringify(generated)
      });
      ue.success(`${count} parallel variants generated!`);
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const merge = () => {
    var _a;
    if (selected.length < 2) {
      ue.error("Select at least 2 variants to merge");
      return;
    }
    const chosen = variants.filter((v) => selected.includes(v.id));
    const mergedResult = `${chosen.map((v) => v.name).join(" + ")} — Quantum Merged Project combining: ${chosen.map((v) => v.uniqueFeature).join(", ")}. Optimal tokenomics: ${((_a = chosen[0]) == null ? void 0 : _a.tokenomics) ?? ""}.`;
    setMerged(mergedResult);
    ue.success("Quantum merge complete!");
  };
  const toggleSelect = (id) => {
    setSelected(
      (prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-5xl",
      "data-ocid": "parallel_generator.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-golden hover:glow-text-golden mb-8 transition-colors",
            "data-ocid": "parallel_generator.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-golden/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-golden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-8 h-8 text-neon-golden" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-golden/20 text-neon-golden border-neon-golden/40 mb-3 px-3 py-1", children: "5D QUANTUM" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-golden mb-3", children: "Quantum Parallel Generator" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Runs multiple AI ideation threads simultaneously for alternate project outcomes. Select the best variants and merge them into a single optimal masterpiece." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-golden/30 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-2 space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Concept *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "parallel_generator.concept_input",
                  value: concept,
                  onChange: (e) => setConcept(e.target.value),
                  placeholder: "e.g. AI-powered decentralized exchange",
                  className: "bg-card/50 border-neon-golden/30"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Parallel Threads" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "parallel_generator.threads_input",
                  type: "number",
                  value: threads,
                  onChange: (e) => setThreads(e.target.value),
                  min: "2",
                  max: "6",
                  className: "bg-card/50 border-neon-golden/30"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 mt-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "parallel_generator.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "flex-1 bg-gradient-to-r from-neon-golden to-neon-magenta text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Running",
                  " ",
                  threads,
                  " Parallel Threads..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Shuffle, { className: "w-4 h-4 mr-2" }),
                  " Generate Variants (3 ICP)"
                ] })
              }
            ),
            variants.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                "data-ocid": "parallel_generator.merge_button",
                onClick: merge,
                variant: "outline",
                className: "border-neon-cyan/40 text-neon-cyan hover:bg-neon-cyan/10 px-6",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(GitMerge, { className: "w-4 h-4 mr-2" }),
                  " Merge Selected (",
                  selected.length,
                  ")"
                ]
              }
            )
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-golden/40 text-center mb-8",
            "data-ocid": "parallel_generator.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-12 h-12 text-neon-golden mx-auto quantum-float mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-xl font-bold font-orbitron text-neon-golden", children: [
                "Running ",
                threads,
                " Quantum Threads..."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Generating alternate project timelines simultaneously" })
            ]
          }
        ),
        variants.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "space-y-4 mb-6",
            "data-ocid": "parallel_generator.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-golden", children: "Select Variants to Merge" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Total parallel projects:",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-golden font-bold", children: projects.length })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: variants.map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `parallel_generator.variant.${v.id}`,
                  onClick: () => toggleSelect(v.id),
                  className: `p-4 rounded-xl border text-left transition-all ${selected.includes(v.id) ? "border-neon-golden bg-neon-golden/15 shadow-neon-golden" : "border-neon-golden/20 bg-card/30 hover:border-neon-golden/50"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-neon-golden font-orbitron text-sm", children: v.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-neon-cyan", children: [
                        v.score,
                        "%"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-neon-magenta mb-1", children: v.angle }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: v.tokenomics }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-dark-green mt-1", children: [
                      "✦ ",
                      v.uniqueFeature
                    ] })
                  ]
                },
                v.id
              )) })
            ]
          }
        ),
        merged && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-cyan/40 space-y-4",
            "data-ocid": "parallel_generator.merged_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Quantum Merged Project" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-cyan/40 text-neon-cyan",
                    "data-ocid": "parallel_generator.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Export"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: merged })
            ]
          }
        )
      ]
    }
  );
}
export {
  QuantumParallelGenerator as default
};
