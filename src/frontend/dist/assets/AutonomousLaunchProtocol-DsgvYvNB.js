import { c as createLucideIcon, r as reactExports, H as useCreateLaunchProtocol, J as useGetAllLaunchProtocols, j as jsxRuntimeExports, A as ArrowLeft, R as Rocket, B as Badge, b as Card, L as Label, I as Input, o as Textarea, d as Button, D as Download, h as CircleCheckBig, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const LAUNCH_PHASES = [
  {
    phase: "1",
    name: "Token Creation",
    tasks: [
      "Deploy ICP ICRC-1 token",
      "Set total supply & decimals",
      "Configure burn mechanics"
    ]
  },
  {
    phase: "2",
    name: "Validation & Audit",
    tasks: [
      "Smart contract security review",
      "Tokenomics stress test",
      "Community pre-launch review"
    ]
  },
  {
    phase: "3",
    name: "Liquidity Bootstrap",
    tasks: [
      "Create ICPswap liquidity pool",
      "Set initial price range",
      "Lock liquidity 12 months"
    ]
  },
  {
    phase: "4",
    name: "Marketing Automation",
    tasks: [
      "Twitter launch thread",
      "Telegram community blast",
      "Crypto PR distribution"
    ]
  },
  {
    phase: "5",
    name: "Exchange Listing",
    tasks: ["ICPswap listing", "CoinGecko submission", "CoinMarketCap listing"]
  }
];
function AutonomousLaunchProtocol({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [symbol, setSymbol] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [launchDate, setLaunchDate] = reactExports.useState("");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const [activePhase, setActivePhase] = reactExports.useState(0);
  const { mutateAsync: createProtocol } = useCreateLaunchProtocol();
  const { data: protocols = [] } = useGetAllLaunchProtocols();
  const generate = async () => {
    if (!projectName || !symbol) {
      ue.error("Project name and symbol required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2800));
      const report = JSON.stringify({
        projectName,
        symbol,
        estimatedLaunchDate: launchDate || "Q2 2025",
        totalSteps: LAUNCH_PHASES.reduce((acc, p) => acc + p.tasks.length, 0),
        phases: LAUNCH_PHASES,
        icpDeployment: `Token canister will be deployed on ICP mainnet with ${symbol} ticker`,
        estimatedGasCost: "0.001 ICP per transaction",
        adminWallet1: "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03",
        adminWallet2: "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3",
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createProtocol({
        projectName,
        symbol,
        description,
        launchDate,
        report
      });
      setResult(report);
      setActivePhase(0);
      ue.success("Launch protocol ready!");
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
      "data-ocid": "launch_protocol.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors",
            "data-ocid": "launch_protocol.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Rocket, { className: "w-8 h-8 text-neon-cyan" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1", children: "ZERO COMPETITION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-cyan mb-3", children: "Autonomous Launch Protocol" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Fully automates token creation, validation, deployment, liquidity setup, and marketing pipeline on the ICP blockchain. From concept to listing in one protocol." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Launch Parameters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "launch_protocol.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumMint Token",
                    className: "bg-card/50 border-neon-cyan/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Token Symbol *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "launch_protocol.symbol_input",
                    value: symbol,
                    onChange: (e) => setSymbol(e.target.value.toUpperCase()),
                    placeholder: "QMT",
                    maxLength: 6,
                    className: "bg-card/50 border-neon-cyan/30 font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Target Launch Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "launch_protocol.date_input",
                    type: "date",
                    value: launchDate,
                    onChange: (e) => setLaunchDate(e.target.value),
                    className: "bg-card/50 border-neon-cyan/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    "data-ocid": "launch_protocol.description_input",
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    placeholder: "Brief project description...",
                    className: "bg-card/50 border-neon-cyan/30 min-h-[70px]"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "launch_protocol.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-cyan to-dark-green text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Building Protocol..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Rocket, { className: "w-4 h-4 mr-2" }),
                  " Generate Launch Protocol (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan mb-4", children: "Protocol Phases" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: LAUNCH_PHASES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-3 rounded-lg bg-card/30 border border-neon-cyan/10",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-neon-cyan/20 border border-neon-cyan/40 flex items-center justify-center text-neon-cyan text-xs font-bold shrink-0", children: p.phase }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: p.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-neon-cyan/50 ml-auto" })
                ]
              },
              p.phase
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Protocols launched:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-cyan font-bold", children: protocols.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-cyan/40 text-center",
            "data-ocid": "launch_protocol.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Rocket, { className: "w-12 h-12 text-neon-cyan mx-auto quantum-float mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Architecting Launch Protocol..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Generating full token launch pipeline for ICP blockchain" })
            ]
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-cyan/40 space-y-6",
            "data-ocid": "launch_protocol.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-cyan", children: "Launch Protocol Ready" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-dark-green", children: [
                    parsed.totalSteps,
                    " steps · ",
                    parsed.estimatedLaunchDate
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-cyan/40 text-neon-cyan",
                    "data-ocid": "launch_protocol.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Export PDF"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: LAUNCH_PHASES.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": `launch_protocol.phase.${p.phase}`,
                  onClick: () => setActivePhase(i),
                  className: `w-full p-4 rounded-xl border text-left transition-all ${activePhase === i ? "border-neon-cyan bg-neon-cyan/10" : "border-neon-cyan/20 bg-card/30 hover:border-neon-cyan/40"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-neon-cyan/20 border border-neon-cyan flex items-center justify-center text-neon-cyan text-xs font-bold", children: p.phase }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-neon-cyan text-sm", children: p.name })
                    ] }),
                    activePhase === i && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1.5 pl-10", children: p.tasks.map((task) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3.5 h-3.5 text-dark-green shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: task })
                    ] }, task)) })
                  ]
                },
                p.phase
              )) })
            ]
          }
        )
      ]
    }
  );
}
export {
  AutonomousLaunchProtocol as default
};
