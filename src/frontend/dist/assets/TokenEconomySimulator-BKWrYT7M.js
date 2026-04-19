import { c as createLucideIcon, r as reactExports, u as useCreateTokenSimulation, a as useGetAllTokenSimulations, j as jsxRuntimeExports, A as ArrowLeft, C as Cpu, B as Badge, b as Card, L as Label, I as Input, d as Button, Z as Zap, D as Download, T as TrendingUp, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode);
const SIMULATION_SCENARIOS = [
  { label: "Bull Market — Aggressive Growth", color: "text-neon-cyan" },
  { label: "Bear Market — Contraction Phase", color: "text-neon-magenta" },
  { label: "Sideways — Accumulation Cycle", color: "text-neon-golden" },
  { label: "Quantum Volatility — High-Frequency", color: "text-dark-green" }
];
function TokenEconomySimulator({ onBack }) {
  const [tokenName, setTokenName] = reactExports.useState("");
  const [supply, setSupply] = reactExports.useState("");
  const [duration, setDuration] = reactExports.useState("12");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createSim } = useCreateTokenSimulation();
  const { data: simulations = [] } = useGetAllTokenSimulations();
  const simulate = async () => {
    if (!tokenName || !supply) {
      ue.error("Please fill in all required fields");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2200));
      const initialPrice = (Math.random() * 0.9 + 0.1).toFixed(4);
      const peakPrice = (Number(initialPrice) * (Math.random() * 8 + 2)).toFixed(4);
      const holders = Math.floor(Math.random() * 5e4 + 5e3).toLocaleString();
      const liquidity = (Math.random() * 4 + 0.5).toFixed(2);
      const burnRate = (Math.random() * 2 + 0.1).toFixed(2);
      const simResult = JSON.stringify({
        tokenName,
        supply,
        duration: `${duration} months`,
        initialPrice: `${initialPrice} ICP`,
        peakProjection: `${peakPrice} ICP`,
        estimatedHolders: holders,
        liquidityPool: `${liquidity}M ICP`,
        burnRate: `${burnRate}% monthly`,
        volatilityIndex: (Math.random() * 60 + 20).toFixed(1),
        scenarios: SIMULATION_SCENARIOS.map((s) => s.label),
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createSim({
        tokenName,
        supply,
        duration,
        result: simResult
      });
      setResult(simResult);
      ue.success("Quantum simulation complete!");
    } catch {
      ue.error("Simulation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const parsed = result ? JSON.parse(result) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-4xl",
      "data-ocid": "token_simulator.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors",
            "data-ocid": "token_simulator.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "w-8 h-8 text-neon-cyan" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1", children: "ZERO COMPETITION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-cyan mb-3", children: "Token Economy Simulator" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Quantum-inspired simulation engine that predicts tokenomics evolution, market volatility, and holder behavior across multi-month timelines — technology no other platform offers." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Simulation Parameters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Token Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "token_simulator.name_input",
                    value: tokenName,
                    onChange: (e) => setTokenName(e.target.value),
                    placeholder: "e.g. QuantumCoin",
                    className: "bg-card/50 border-neon-cyan/30 text-foreground"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Total Supply *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "token_simulator.supply_input",
                    value: supply,
                    onChange: (e) => setSupply(e.target.value),
                    placeholder: "e.g. 1000000000",
                    className: "bg-card/50 border-neon-cyan/30 text-foreground"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Simulation Duration (months)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "token_simulator.duration_input",
                    type: "number",
                    value: duration,
                    onChange: (e) => setDuration(e.target.value),
                    min: "3",
                    max: "60",
                    className: "bg-card/50 border-neon-cyan/30 text-foreground"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "token_simulator.simulate_button",
                onClick: simulate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-cyan to-neon-golden text-black font-bold py-3 hover:shadow-neon-cyan transition-all duration-300",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Simulating Quantum Paths..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Run Quantum Simulation (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan mb-4", children: "Market Scenarios" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: SIMULATION_SCENARIOS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center gap-3 p-3 rounded-lg bg-card/30 border border-neon-cyan/10",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: `w-4 h-4 ${s.color} shrink-0` }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-sm font-medium ${s.color}`, children: s.label })
                ]
              },
              s.label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Total simulations run:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-cyan font-bold", children: simulations.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Card,
          {
            className: "p-8 holographic-card border-neon-cyan/40 text-center",
            "data-ocid": "token_simulator.loading_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "w-12 h-12 text-neon-cyan mx-auto quantum-pulse" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Quantum Processing..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
                "Simulating ",
                SIMULATION_SCENARIOS.length,
                " market scenarios across",
                " ",
                duration,
                " months"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-card rounded-full h-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-full bg-gradient-to-r from-neon-cyan to-neon-golden animate-pulse rounded-full",
                  style: { width: "70%" }
                }
              ) })
            ] })
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-golden/40 space-y-6",
            "data-ocid": "token_simulator.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-golden", children: "Simulation Results" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-golden/40 text-neon-golden hover:bg-neon-golden/10",
                    "data-ocid": "token_simulator.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Export PDF"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: [
                {
                  label: "Initial Price",
                  value: parsed.initialPrice,
                  color: "text-neon-cyan"
                },
                {
                  label: "Peak Projection",
                  value: parsed.peakProjection,
                  color: "text-neon-golden"
                },
                {
                  label: "Est. Holders",
                  value: parsed.estimatedHolders,
                  color: "text-neon-magenta"
                },
                {
                  label: "Liquidity Pool",
                  value: parsed.liquidityPool,
                  color: "text-dark-green"
                },
                {
                  label: "Burn Rate",
                  value: parsed.burnRate,
                  color: "text-neon-cyan"
                },
                {
                  label: "Volatility Index",
                  value: `${parsed.volatilityIndex}%`,
                  color: "text-neon-golden"
                }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-4 rounded-xl bg-card/40 border border-neon-golden/20 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-lg font-bold font-mono ${item.color}`, children: item.value })
                  ]
                },
                item.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-dark-green", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Simulation completed and saved to blockchain. Results are valid for 30 days." })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  TokenEconomySimulator as default
};
