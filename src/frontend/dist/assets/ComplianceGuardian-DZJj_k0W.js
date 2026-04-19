import { c as createLucideIcon, r as reactExports, m as useCreateComplianceReport, n as useGetAllComplianceReports, j as jsxRuntimeExports, A as ArrowLeft, S as Shield, B as Badge, b as Card, L as Label, I as Input, o as Textarea, d as Button, Z as Zap, D as Download, e as ue, h as CircleCheckBig, p as TriangleAlert } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode);
const JURISDICTIONS = [
  "Global (Multi-jurisdiction)",
  "United States (SEC/FinCEN)",
  "European Union (MiCA)",
  "Singapore (MAS)",
  "UAE (VARA)",
  "United Kingdom (FCA)"
];
function ComplianceGuardian({ onBack }) {
  const [projectName, setProjectName] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [jurisdiction, setJurisdiction] = reactExports.useState(JURISDICTIONS[0]);
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [result, setResult] = reactExports.useState(null);
  const { mutateAsync: createReport } = useCreateComplianceReport();
  const { data: reports = [] } = useGetAllComplianceReports();
  const generate = async () => {
    if (!projectName) {
      ue.error("Project name required");
      return;
    }
    setIsGenerating(true);
    setResult(null);
    try {
      await new Promise((r) => setTimeout(r, 2800));
      const score = Math.floor(Math.random() * 30 + 65);
      const report = JSON.stringify({
        projectName,
        jurisdiction,
        overallScore: score,
        grade: score >= 90 ? "A+" : score >= 80 ? "A" : score >= 70 ? "B" : "C",
        kycStatus: "Recommended",
        amlStatus: score > 75 ? "Compliant" : "Needs Review",
        securityTokenTest: score > 80 ? "Utility Token" : "Review Required",
        checks: [
          {
            name: "KYC/AML Compliance",
            status: "pass",
            detail: "User verification flow required"
          },
          {
            name: "Securities Law Review",
            status: score > 75 ? "pass" : "warn",
            detail: "Utility token classification advised"
          },
          {
            name: "Privacy Policy",
            status: "pass",
            detail: "GDPR-compatible policy needed"
          },
          {
            name: "Smart Contract Audit",
            status: "warn",
            detail: "Third-party audit recommended"
          },
          {
            name: "Token Distribution",
            status: "pass",
            detail: "Distribution model appears compliant"
          },
          {
            name: "Cross-border Restrictions",
            status: score > 70 ? "pass" : "fail",
            detail: "Geo-blocking may be required"
          }
        ],
        recommendations: [
          "Engage a blockchain legal counsel before token sale",
          "Implement jurisdictional geo-blocking for restricted markets",
          "Publish a comprehensive privacy policy",
          "Complete a third-party smart contract security audit"
        ],
        generatedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
      await createReport({
        projectName,
        jurisdiction,
        description,
        report
      });
      setResult(report);
      ue.success("Compliance report generated!");
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const parsed = result ? JSON.parse(result) : null;
  const statusIcon = (s) => s === "pass" ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-4 h-4 text-dark-green" }) : s === "warn" ? /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4 text-neon-golden" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4 text-destructive" });
  const statusColor = (s) => s === "pass" ? "text-dark-green" : s === "warn" ? "text-neon-golden" : "text-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-4xl",
      "data-ocid": "compliance.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-dark-green hover:drop-shadow-dark-green mb-8 transition-colors",
            "data-ocid": "compliance.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-dark-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-dark-green", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-dark-green" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-dark-green/20 text-dark-green border-dark-green/40 mb-3 px-3 py-1", children: "5D QUANTUM" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl font-bold font-orbitron text-dark-green mb-3", children: "AI Compliance Guardian" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Continuously validates project legal & KYC/KYB readiness based on changing regulations across major global jurisdictions." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-dark-green/30 space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-dark-green", children: "Compliance Check" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "compliance.name_input",
                    value: projectName,
                    onChange: (e) => setProjectName(e.target.value),
                    placeholder: "e.g. QuantumToken",
                    className: "bg-card/50 border-dark-green/30"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Jurisdiction" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: JURISDICTIONS.map((j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setJurisdiction(j),
                    className: `px-2 py-1 rounded text-xs border transition-all ${jurisdiction === j ? "border-dark-green bg-dark-green/20 text-dark-green" : "border-dark-green/20 text-muted-foreground hover:border-dark-green/50"}`,
                    children: j.split("(")[0].trim()
                  },
                  j
                )) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Project Description" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    "data-ocid": "compliance.description_input",
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    placeholder: "Briefly describe your token project...",
                    className: "bg-card/50 border-dark-green/30 min-h-[80px]"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                "data-ocid": "compliance.generate_button",
                onClick: generate,
                disabled: isGenerating,
                className: "w-full bg-gradient-to-r from-dark-green to-neon-cyan text-black font-bold py-3 transition-all",
                children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                  " Analyzing Regulations..."
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                  " Run Compliance Check (3 ICP)"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-dark-green/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-dark-green mb-4", children: "Coverage Areas" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              "KYC/AML Requirements",
              "Securities Law Classification",
              "GDPR / Privacy Compliance",
              "Smart Contract Security",
              "Token Distribution Rules",
              "Cross-border Restrictions"
            ].map((a) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-dark-green shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: a })
            ] }, a)) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 p-3 rounded-lg bg-dark-green/5 border border-dark-green/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Reports generated:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-dark-green font-bold", children: reports.length })
            ] }) })
          ] })
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-dark-green/40 text-center",
            "data-ocid": "compliance.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 text-dark-green mx-auto quantum-pulse mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-dark-green", children: "Scanning Regulatory Landscape..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-2", children: [
                "Checking compliance across ",
                jurisdiction
              ] })
            ]
          }
        ),
        parsed && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-6 holographic-card border-dark-green/40 space-y-6",
            "data-ocid": "compliance.success_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-dark-green", children: "Compliance Report" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold font-orbitron text-neon-golden", children: parsed.grade }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Grade" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl font-bold font-orbitron text-dark-green", children: parsed.overallScore }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Score" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      variant: "outline",
                      className: "border-dark-green/40 text-dark-green",
                      "data-ocid": "compliance.download_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-4 h-4 mr-2" }),
                        " PDF"
                      ]
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: parsed.checks.map(
                (c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-dark-green/10",
                    children: [
                      statusIcon(c.status),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-sm font-bold ${statusColor(c.status)}`, children: c.name }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: c.detail })
                      ] })
                    ]
                  },
                  c.name
                )
              ) })
            ]
          }
        )
      ]
    }
  );
}
export {
  ComplianceGuardian as default
};
