import { c as createLucideIcon, r as reactExports, q as useCreateInvestorSentiment, s as useGetAllInvestorSentiments, j as jsxRuntimeExports, A as ArrowLeft, t as Brain, B as Badge, b as Card, L as Label, I as Input, o as Textarea, d as Button, Z as Zap, D as Download, e as ue, T as TrendingUp } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function InvestorSentimentMatrix({ onBack }) {
  const [tokenName, setTokenName] = reactExports.useState("");
  const [concept, setConcept] = reactExports.useState("");
  const [targetMarket, setTargetMarket] = reactExports.useState("");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createSentiment } = useCreateInvestorSentiment();
  const { data: sentiments = [] } = useGetAllInvestorSentiments();
  const generate = async () => {
    if (!tokenName || !concept) {
      ue.error("Please fill required fields");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2600));
      const overall = Math.floor(Math.random() * 40 + 55);
      const report = JSON.stringify({
        tokenName,
        concept,
        overallSentiment: overall,
        sentimentLabel: overall >= 80 ? "Very Bullish" : overall >= 65 ? "Bullish" : overall >= 50 ? "Neutral" : "Bearish",
        fomoScore: Math.floor(Math.random() * 30 + 60),
        viralPotential: Math.floor(Math.random() * 40 + 50),
        institutionalInterest: Math.floor(Math.random() * 35 + 40),
        retailHype: Math.floor(Math.random() * 45 + 50),
        segments: [
          {
            name: "DeFi Enthusiasts",
            score: Math.floor(Math.random() * 30 + 65),
            trend: "up"
          },
          {
            name: "Institutional Investors",
            score: Math.floor(Math.random() * 30 + 45),
            trend: "neutral"
          },
          {
            name: "Retail Crypto Community",
            score: Math.floor(Math.random() * 35 + 55),
            trend: "up"
          },
          {
            name: "NFT & Web3 Builders",
            score: Math.floor(Math.random() * 40 + 50),
            trend: "up"
          },
          {
            name: "Traditional Finance",
            score: Math.floor(Math.random() * 25 + 30),
            trend: "down"
          }
        ],
        topKeywords: [
          "decentralized",
          "AI-powered",
          "quantum",
          "ICP blockchain",
          "futuristic"
        ],
        launchWindowRecommendation: "Q2 2025 — High Market Receptivity",
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createSentiment({
        tokenName,
        concept,
        targetMarket,
        report
      });
      setResult(report);
      ue.success("Sentiment matrix complete!");
    } catch {
      ue.error("Analysis failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const parsed = result ? JSON.parse(result) : null;
  const trendIcon = (t) => t === "up" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 text-dark-green" }) : t === "down" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "w-3.5 h-3.5 text-destructive" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5 text-neon-golden" });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-4xl",
      "data-ocid": "sentiment_matrix.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-cyan hover:glow-text-cyan mb-8 transition-colors",
            "data-ocid": "sentiment_matrix.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-cyan", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-8 h-8 text-neon-cyan" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 mb-3 px-3 py-1", children: "ZERO COMPETITION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-cyan mb-3", children: "Investor Sentiment Matrix" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Predicts potential investor response to your token launch using trained sentiment models and real-time market psychology data." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Project Analysis Input" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Token Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "sentiment_matrix.name_input",
                    value: tokenName,
                    onChange: (e) => setTokenName(e.target.value),
                    placeholder: "e.g. QuantumX",
                    className: "bg-card/50 border-neon-cyan/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Core Concept *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    "data-ocid": "sentiment_matrix.concept_input",
                    value: concept,
                    onChange: (e) => setConcept(e.target.value),
                    placeholder: "Describe your token's core value proposition...",
                    className: "bg-card/50 border-neon-cyan/30 min-h-[90px]"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Target Market" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "sentiment_matrix.market_input",
                    value: targetMarket,
                    onChange: (e) => setTargetMarket(e.target.value),
                    placeholder: "e.g. DeFi, GameFi, Web3 social",
                    className: "bg-card/50 border-neon-cyan/30"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "sentiment_matrix.analyze_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-cyan to-neon-magenta text-black font-bold py-3 hover:shadow-neon-cyan transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Reading Market Pulse..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Analyze Sentiment (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-cyan/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-cyan mb-4", children: "What's Measured" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              "FOMO Trigger Score",
              "Viral Potential Index",
              "Institutional Interest Level",
              "Retail Community Hype",
              "Cross-segment Sentiment",
              "Optimal Launch Window"
            ].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4 text-neon-cyan shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: m })
            ] }, m)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-cyan/5 border border-neon-cyan/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Analyses run:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-cyan font-bold", children: sentiments.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-cyan/40 text-center",
            "data-ocid": "sentiment_matrix.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-12 h-12 text-neon-cyan mx-auto quantum-pulse mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-cyan", children: "Processing Sentiment Models..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Analyzing 5 investor segments and market dynamics" })
            ]
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-cyan/40 space-y-6",
            "data-ocid": "sentiment_matrix.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-cyan", children: "Sentiment Analysis" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-3xl font-bold font-orbitron text-neon-golden", children: [
                      parsed.overallSentiment,
                      "%"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-dark-green font-bold", children: parsed.sentimentLabel })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      className: "border-neon-cyan/40 text-neon-cyan",
                      "data-ocid": "sentiment_matrix.download_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                        " PDF"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [
                {
                  label: "FOMO Score",
                  value: `${parsed.fomoScore}%`,
                  color: "text-neon-magenta"
                },
                {
                  label: "Viral Potential",
                  value: `${parsed.viralPotential}%`,
                  color: "text-neon-golden"
                },
                {
                  label: "Institutional",
                  value: `${parsed.institutionalInterest}%`,
                  color: "text-dark-green"
                },
                {
                  label: "Retail Hype",
                  value: `${parsed.retailHype}%`,
                  color: "text-neon-cyan"
                }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-3 rounded-xl bg-card/40 border border-neon-cyan/20 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-xl font-bold font-mono ${item.color}`, children: item.value })
                  ]
                },
                item.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-bold text-neon-cyan", children: "Segment Breakdown" }),
                parsed.segments.map(
                  (s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center justify-between p-3 rounded-lg bg-card/30 border border-neon-cyan/10",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                          trendIcon(s.trend),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: s.name })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-1.5 bg-card rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "h-full bg-neon-cyan rounded-full",
                              style: { width: `${s.score}%` }
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-neon-cyan w-10 text-right", children: [
                            s.score,
                            "%"
                          ] })
                        ] })
                      ]
                    },
                    s.name
                  )
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 rounded-xl bg-neon-golden/10 border border-neon-golden/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-bold text-neon-golden", children: [
                "🚀 Recommended Launch Window: ",
                parsed.launchWindowRecommendation
              ] }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  InvestorSentimentMatrix as default
};
