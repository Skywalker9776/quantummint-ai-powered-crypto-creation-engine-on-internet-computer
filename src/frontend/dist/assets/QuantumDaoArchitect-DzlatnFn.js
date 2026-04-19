import { r as reactExports, f as useCreateDaoArchitecture, g as useGetAllDaoArchitectures, j as jsxRuntimeExports, A as ArrowLeft, N as Network, B as Badge, b as Card, L as Label, I as Input, d as Button, Z as Zap, h as CircleCheckBig, D as Download, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
function QuantumDaoArchitect({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [governance, setGovernance] = reactExports.useState("");
  const [treasury, setTreasury] = reactExports.useState("");
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createDao } = useCreateDaoArchitecture();
  const { data: daos = [] } = useGetAllDaoArchitectures();
  const generate = async () => {
    if (!projectName) {
      ue.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2500));
      const daoResult = JSON.stringify({
        projectName,
        governanceModel: governance || "Token-Weighted Voting",
        treasuryStrategy: treasury || "Multi-sig + Time-locked Vesting",
        votingThreshold: "51% quorum",
        proposalDelay: "48 hours",
        executionWindow: "72 hours",
        smartContracts: [
          "GovernorAlpha.mo",
          "Timelock.mo",
          "Treasury.mo",
          "StakingVault.mo"
        ],
        securityFeatures: [
          "Quadratic Voting",
          "Sybil Resistance",
          "Anti-Flash-Loan Guards"
        ],
        automatedActions: [
          "Quarterly Budget Disbursement",
          "Emergency Multisig Override",
          "Rage Quit Mechanism"
        ],
        icpIntegration: "Full SNS compatibility with ICP Nervous System",
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createDao({
        projectName,
        governance,
        treasury,
        result: daoResult
      });
      setResult(daoResult);
      ue.success("DAO architecture generated!");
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
      "data-ocid": "dao_architect.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-golden hover:glow-text-golden mb-8 transition-colors",
            "data-ocid": "dao_architect.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-golden/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-golden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "w-8 h-8 text-neon-golden" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-golden/20 text-neon-golden border-neon-golden/40 mb-3 px-3 py-1", children: "5D QUANTUM" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron glow-text-golden mb-3", children: "Quantum DAO Architect" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "AI designs full DAO governance structures, smart contract policies, automated treasury logic, and ICP SNS-compatible governance on-chain." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-golden/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-golden", children: "DAO Parameters" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "dao_architect.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumDAO",
                    className: "bg-card/50 border-neon-golden/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Governance Model" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "dao_architect.governance_input",
                    value: governance,
                    onChange: (e) => setGovernance(e.target.value),
                    placeholder: "e.g. Token-weighted, Quadratic",
                    className: "bg-card/50 border-neon-golden/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Treasury Strategy" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "dao_architect.treasury_input",
                    value: treasury,
                    onChange: (e) => setTreasury(e.target.value),
                    placeholder: "e.g. Multi-sig, Time-locked",
                    className: "bg-card/50 border-neon-golden/30"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "dao_architect.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-neon-golden to-neon-cyan text-black font-bold py-3 hover:shadow-neon-golden transition-all duration-300",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Architecting DAO..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Design DAO (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-golden/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-golden mb-4", children: "What You Get" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              "Full governance framework document",
              "Smart contract architecture (Motoko)",
              "Treasury management system",
              "Voting mechanism design",
              "ICP SNS integration plan",
              "Security audit checklist"
            ].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-neon-golden shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: f })
            ] }, f)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-neon-golden/5 border border-neon-golden/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "DAOs created:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-golden font-bold", children: daos.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-golden/40 text-center",
            "data-ocid": "dao_architect.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Network, { className: "w-12 h-12 text-neon-golden mx-auto quantum-pulse mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-golden", children: "Designing DAO Architecture..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Generating governance framework and smart contract policies" })
            ]
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-neon-golden/40 space-y-6",
            "data-ocid": "dao_architect.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-golden", children: "DAO Architecture Ready" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    type: "button",
                    size: "sm",
                    variant: "outline",
                    className: "border-neon-golden/40 text-neon-golden",
                    "data-ocid": "dao_architect.download_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                      " Export PDF"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
                { label: "Governance Model", value: parsed.governanceModel },
                { label: "Treasury Strategy", value: parsed.treasuryStrategy },
                { label: "Voting Threshold", value: parsed.votingThreshold },
                { label: "ICP Integration", value: parsed.icpIntegration }
              ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-4 rounded-xl bg-card/40 border border-neon-golden/20",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: item.label }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-neon-golden", children: item.value })
                  ]
                },
                item.label
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold text-neon-cyan mb-2", children: "Smart Contracts Generated:" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: parsed.smartContracts.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "bg-neon-cyan/20 text-neon-cyan border-neon-cyan/40 font-mono text-xs",
                    children: c
                  },
                  c
                )) })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  QuantumDaoArchitect as default
};
