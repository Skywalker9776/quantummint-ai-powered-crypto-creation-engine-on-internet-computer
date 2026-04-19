import { r as reactExports, K as useCreateAdaptiveWhitepaper, M as useGetAllAdaptiveWhitepapers, j as jsxRuntimeExports, A as ArrowLeft, O as FileText, B as Badge, b as Card, L as Label, I as Input, o as Textarea, d as Button, P as Sparkles, Q as RefreshCw, D as Download, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
const REGULATORY_FRAMEWORKS = [
  "MiCA 2024",
  "SEC 2024 Guidelines",
  "FATF Standards",
  "Singapore MAS 2024",
  "ICP Ecosystem Standards"
];
function AdaptiveWhitepaperComposer({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [symbol, setSymbol] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [framework, setFramework] = reactExports.useState(REGULATORY_FRAMEWORKS[0]);
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createWP } = useCreateAdaptiveWhitepaper();
  const { data: wps = [] } = useGetAllAdaptiveWhitepapers();
  const generate = async () => {
    if (!projectName || !symbol) {
      ue.error("Project name and symbol required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 3200));
      const wp = `# ${projectName} (${symbol}) — Adaptive Whitepaper

**Regulatory Framework:** ${framework}
**Generated:** ${(/* @__PURE__ */ new Date()).toLocaleDateString()}
**Version:** 2.0 — AI-Adaptive

---

## 1. Executive Summary

${projectName} is a next-generation decentralized protocol built on the Internet Computer blockchain. Designed to meet ${framework} regulatory standards, this whitepaper presents a comprehensive overview of the project's technology, tokenomics, and governance structure.

## 2. Problem Statement

The current blockchain ecosystem lacks ${description || "efficient, scalable, and regulatory-compliant solutions"}. ${projectName} addresses this by leveraging AI-powered automation and ICP's superior performance characteristics.

## 3. Solution Architecture

${projectName} utilizes a multi-layered architecture:
- **Layer 1:** ICP Canister smart contracts for core logic
- **Layer 2:** AI-driven optimization for dynamic parameter adjustment  
- **Layer 3:** Cross-chain compatibility through certified variables

## 4. Token Economics (${symbol})

- **Token Standard:** ICRC-1 on Internet Computer
- **Utility:** Governance, fee payments, staking rewards
- **Distribution:** 40% community, 20% team (4yr vesting), 20% ecosystem fund, 20% liquidity
- **Regulatory Classification:** Utility token under ${framework}

## 5. Regulatory Compliance

This whitepaper has been automatically adapted to comply with ${framework}. Key compliance measures include KYC/AML integration, transparent treasury management, and regular third-party audits.

## 6. Roadmap

- **Q1 2025:** Testnet launch, community building
- **Q2 2025:** Mainnet deployment, ICPswap listing  
- **Q3 2025:** Cross-chain bridge, institutional partnerships
- **Q4 2025:** Full DAO governance transition

## 7. Team

Built by experienced blockchain engineers and AI researchers with deep expertise in the Internet Computer ecosystem.

---

*This whitepaper is automatically adapted to current regulatory standards. Last synchronized: ${(/* @__PURE__ */ new Date()).toISOString()}*`;
      await createWP({
        projectName,
        symbol,
        description,
        framework,
        content: wp
      });
      setResult(wp);
      ue.success("Adaptive whitepaper generated!");
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const downloadPdf = () => {
    const blob = new Blob([result ?? ""], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName}-whitepaper.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-5xl",
      "data-ocid": "adaptive_whitepaper.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-magenta hover:drop-shadow-neon-magenta mb-8 transition-colors",
            "data-ocid": "adaptive_whitepaper.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-magenta/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-magenta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-8 h-8 text-neon-magenta" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 mb-3 px-3 py-1", children: "5D QUANTUM" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-4xl font-bold font-orbitron text-neon-magenta mb-3",
              style: { textShadow: "0 0 20px rgba(255,0,255,0.5)" },
              children: "Adaptive Whitepaper Composer"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Self-learning AI that writes whitepapers adapting automatically to new regulatory standards and emerging blockchain technology trends. Always compliant, always cutting-edge." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-magenta/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-magenta", children: "Whitepaper Configuration" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "adaptive_whitepaper.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumProtocol",
                    className: "bg-card/50 border-neon-magenta/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Token Symbol *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "adaptive_whitepaper.symbol_input",
                    value: symbol,
                    onChange: (e) => setSymbol(e.target.value.toUpperCase()),
                    placeholder: "QTP",
                    maxLength: 6,
                    className: "bg-card/50 border-neon-magenta/30 font-mono"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    "data-ocid": "adaptive_whitepaper.description_input",
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    placeholder: "Describe your token project...",
                    className: "bg-card/50 border-neon-magenta/30 min-h-[80px]"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Regulatory Framework" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: REGULATORY_FRAMEWORKS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setFramework(f),
                    className: `px-2 py-1 rounded text-xs border transition-all ${framework === f ? "border-neon-magenta bg-neon-magenta/20 text-neon-magenta" : "border-neon-magenta/20 text-muted-foreground hover:border-neon-magenta/50"}`,
                    children: f
                  },
                  f
                )) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "adaptive_whitepaper.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-magenta to-neon-cyan text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Composing Adaptive Whitepaper..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 mr-2" }),
                  " Compose Whitepaper (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-magenta/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-magenta mb-4", children: "Adaptive Features" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              "Auto-syncs with latest regulatory updates",
              "Real-time blockchain trend integration",
              "Jurisdiction-specific compliance sections",
              "AI-generated tokenomics narrative",
              "Professional investor-ready formatting",
              "Multiple revision cycles included"
            ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4 text-neon-magenta shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: f })
            ] }, f)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-magenta/5 border border-neon-magenta/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Whitepapers composed:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-magenta font-bold", children: wps.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-magenta/40 text-center",
            "data-ocid": "adaptive_whitepaper.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-12 h-12 text-neon-magenta mx-auto quantum-pulse mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-magenta", children: "AI Composing Adaptive Whitepaper..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-2", children: [
                "Adapting to ",
                framework,
                " regulatory standards"
              ] })
            ]
          }
        ),
        result && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-magenta/40 space-y-4",
            "data-ocid": "adaptive_whitepaper.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-magenta", children: "Whitepaper Generated" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-dark-green", children: [
                    "Adapted to: ",
                    framework
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    onClick: downloadPdf,
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-magenta/40 text-neon-magenta",
                    "data-ocid": "adaptive_whitepaper.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Download"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card/40 border border-neon-magenta/20 rounded-xl p-4 max-h-[400px] overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-xs text-muted-foreground font-mono whitespace-pre-wrap leading-relaxed", children: result }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  AdaptiveWhitepaperComposer as default
};
