import { c as createLucideIcon, r as reactExports, x as useCreateNftGovernance, y as useGetAllNftGovernances, j as jsxRuntimeExports, A as ArrowLeft, F as Fingerprint, B as Badge, b as Card, L as Label, I as Input, o as Textarea, d as Button, Z as Zap, D as Download, h as CircleCheckBig, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", key: "g0fldk" }],
  ["path", { d: "m21 2-9.6 9.6", key: "1j0ho8" }],
  ["circle", { cx: "7.5", cy: "15.5", r: "5.5", key: "yqb3hr" }]
];
const Key = createLucideIcon("key", __iconNode);
function NftGovernance({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [totalNfts, setTotalNfts] = reactExports.useState("10000");
  const [votingPower, setVotingPower] = reactExports.useState("1 NFT = 1 Vote");
  const [milestones, setMilestones] = reactExports.useState("");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createGov } = useCreateNftGovernance();
  const { data: govs = [] } = useGetAllNftGovernances();
  const generate = async () => {
    if (!projectName) {
      ue.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2400));
      const report = JSON.stringify({
        projectName,
        totalNfts,
        votingPower,
        tiers: [
          {
            name: "Genesis Holder",
            nfts: "1-100",
            power: "10x voting",
            access: "All features + Alpha access"
          },
          {
            name: "Core Member",
            nfts: "101-1000",
            power: "5x voting",
            access: "Premium features + governance"
          },
          {
            name: "Community",
            nfts: "1001+",
            power: "1x voting",
            access: "Standard governance participation"
          }
        ],
        milestoneNfts: [
          {
            milestone: "Q1 2025 Launch",
            nftId: "LAUNCH-001",
            unlocks: "Core feature access"
          },
          {
            milestone: "Q2 2025 Mainnet",
            nftId: "MAINNET-001",
            unlocks: "Full DAO voting rights"
          },
          {
            milestone: "Q3 2025 Exchange Listing",
            nftId: "LISTING-001",
            unlocks: "Revenue sharing tier"
          }
        ],
        smartContracts: [
          "NFTGovernor.mo",
          "VotingEscrow.mo",
          "MilestoneNFT.mo",
          "AccessControl.mo"
        ],
        icpNervousSystem: "Compatible with ICP NNS governance standards",
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createGov({
        projectName,
        totalNfts,
        votingPower,
        milestones,
        report
      });
      setResult(report);
      ue.success("NFT governance system generated!");
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const parsed = result ? JSON.parse(result) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-4xl",
      "data-ocid": "nft_governance.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-magenta hover:drop-shadow-neon-magenta mb-8 transition-colors",
            "data-ocid": "nft_governance.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-magenta/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-magenta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-8 h-8 text-neon-magenta" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 mb-3 px-3 py-1", children: "ZERO COMPETITION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-4xl font-bold font-orbitron text-neon-magenta mb-3",
              style: { textShadow: "0 0 20px rgba(255,0,255,0.5)" },
              children: "NFT Governance Engine"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Transforms each project milestone into NFT-based access keys and automated voting rights on the ICP blockchain. First-of-its-kind governance architecture." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-magenta/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-magenta", children: "Governance Configuration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "nft_governance.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumDAO NFT",
                    className: "bg-card/50 border-neon-magenta/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Total NFT Supply" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "nft_governance.supply_input",
                    value: totalNfts,
                    onChange: (e) => setTotalNfts(e.target.value),
                    placeholder: "10000",
                    className: "bg-card/50 border-neon-magenta/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Voting Power Model" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "nft_governance.voting_input",
                    value: votingPower,
                    onChange: (e) => setVotingPower(e.target.value),
                    placeholder: "1 NFT = 1 Vote",
                    className: "bg-card/50 border-neon-magenta/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Key Milestones" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    "data-ocid": "nft_governance.milestones_input",
                    value: milestones,
                    onChange: (e) => setMilestones(e.target.value),
                    placeholder: "Q1: Launch, Q2: Mainnet...",
                    className: "bg-card/50 border-neon-magenta/30 min-h-[70px]"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "nft_governance.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-magenta to-neon-golden text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Designing System..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Generate NFT Governance (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-magenta/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-magenta mb-4", children: "System Features" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              "Tier-based NFT access levels",
              "Milestone-triggered NFT minting",
              "On-chain voting escrow",
              "Automated treasury unlock",
              "Revenue sharing via NFTs",
              "ICP NNS compatibility"
            ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Key, { className: "w-4 h-4 text-neon-magenta shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: f })
            ] }, f)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-magenta/5 border border-neon-magenta/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Systems created:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-magenta font-bold", children: govs.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-magenta/40 text-center",
            "data-ocid": "nft_governance.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Fingerprint, { className: "w-12 h-12 text-neon-magenta mx-auto quantum-pulse mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-magenta", children: "Architecting NFT Governance..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Building milestone-based access control system" })
            ]
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-magenta/40 space-y-6",
            "data-ocid": "nft_governance.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-magenta", children: "NFT Governance System" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-magenta/40 text-neon-magenta",
                    "data-ocid": "nft_governance.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Export PDF"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-neon-magenta", children: "NFT Tiers" }),
                parsed.tiers.map(
                  (t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-4 rounded-xl bg-card/40 border border-neon-magenta/20",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-neon-magenta text-sm", children: t.name }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 text-xs", children: t.power })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                          "NFT Range: ",
                          t.nfts,
                          " | ",
                          t.access
                        ] })
                      ]
                    },
                    t.name
                  )
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-neon-cyan mb-2", children: "Smart Contracts" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: parsed.smartContracts.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 font-mono text-xs",
                    children: c
                  },
                  c
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-dark-green" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-dark-green font-bold", children: parsed.icpNervousSystem })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  NftGovernance as default
};
