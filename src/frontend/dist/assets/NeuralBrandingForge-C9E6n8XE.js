import { r as reactExports, i as useCreateNeuralBrand, k as useGetAllNeuralBrands, j as jsxRuntimeExports, A as ArrowLeft, l as Atom, B as Badge, b as Card, L as Label, I as Input, d as Button, Z as Zap, D as Download, e as ue } from "./index-RcutD6Y4.js";
import { A as Activity } from "./activity-WQA7p1kl.js";
const STYLE_OPTIONS = [
  "Quantum Holographic",
  "Neon Cyberpunk",
  "Dark Luxury",
  "Minimalist Futuristic",
  "Deep Space"
];
function generateNeonSvg(name, color) {
  const c1 = color;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs><filter id="glow"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="bg" cx="50%" cy="50%" r="50%"><stop offset="0%" stop-color="${c1}" stop-opacity="0.2"/><stop offset="100%" stop-color="#0A0A0F" stop-opacity="1"/></radialGradient></defs><rect width="200" height="200" fill="url(#bg)"/><polygon points="100,20 180,65 180,135 100,180 20,135 20,65" fill="none" stroke="${c1}" stroke-width="2" filter="url(#glow)" opacity="0.8"/><polygon points="100,40 160,73 160,127 100,160 40,127 40,73" fill="none" stroke="${c1}" stroke-width="1" opacity="0.4"/><text x="100" y="108" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="22" fill="${c1}" filter="url(#glow)">${name.slice(0, 4).toUpperCase()}</text><circle cx="100" cy="100" r="60" fill="none" stroke="${c1}" stroke-width="0.5" opacity="0.3"/></svg>`;
}
function NeuralBrandingForge({ onBack }) {
  const [tokenName, setTokenName] = reactExports.useState("");
  const [style, setStyle] = reactExports.useState(STYLE_OPTIONS[0]);
  const [isGenerating, setIsGenerating] = reactExports.useState(false);
  const [logos, setLogos] = reactExports.useState([]);
  const { mutateAsync: createBrand } = useCreateNeuralBrand();
  const { data: brands = [] } = useGetAllNeuralBrands();
  const colors = ["#00FFE0", "#FF00FF", "#FFD700", "#00FF88", "#FF4400"];
  const generate = async () => {
    if (!tokenName) {
      ue.error("Token name required");
      return;
    }
    setIsGenerating(true);
    setLogos([]);
    try {
      await new Promise((r) => setTimeout(r, 1800));
      const generated = colors.map((c) => generateNeonSvg(tokenName, c));
      setLogos(generated);
      await createBrand({
        tokenName,
        style,
        logos: generated.join("|||")
      });
      ue.success("Neural branding generated — 5 variants ready!");
    } catch {
      ue.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };
  const downloadSvg = (svg, index) => {
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tokenName}-logo-v${index + 1}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "container mx-auto px-4 py-10 relative z-10 max-w-4xl",
      "data-ocid": "neural_branding.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-2 text-neon-magenta hover:drop-shadow-neon-magenta mb-8 transition-colors",
            "data-ocid": "neural_branding.back_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
              " Back to Dashboard"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 bg-neon-magenta/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-neon-magenta", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "w-8 h-8 text-neon-magenta" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-neon-magenta/20 text-neon-magenta border-neon-magenta/40 mb-3 px-3 py-1", children: "ZERO COMPETITION" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h1",
            {
              className: "text-4xl font-bold font-orbitron text-neon-magenta mb-3",
              style: { textShadow: "0 0 20px rgba(255,0,255,0.5)" },
              children: "Neural Branding Forge"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Living logos and holographic visuals that evolve dynamically with market sentiment and token milestones. 5 unique variants generated per session." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-6 holographic-card border-neon-magenta/30 mb-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-orbitron text-neon-magenta mb-6", children: "Brand Configuration" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Token Name *" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  "data-ocid": "neural_branding.name_input",
                  value: tokenName,
                  onChange: (e) => setTokenName(e.target.value),
                  placeholder: "e.g. QuantumX",
                  className: "bg-card/50 border-neon-magenta/30"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-neon-golden font-bold text-sm", children: "Visual Style" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: STYLE_OPTIONS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setStyle(s),
                  className: `px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${style === s ? "border-neon-magenta bg-neon-magenta/20 text-neon-magenta" : "border-neon-magenta/20 text-muted-foreground hover:border-neon-magenta/50"}`,
                  children: s
                },
                s
              )) })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              "data-ocid": "neural_branding.generate_button",
              onClick: generate,
              disabled: isGenerating,
              className: "w-full mt-6 bg-gradient-to-r from-neon-magenta to-neon-golden text-black font-bold py-3 hover:shadow-neon-magenta transition-all",
              children: isGenerating ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4 mr-2 animate-spin" }),
                " Forging Neural Brands..."
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                " Generate Brand Kit (3 ICP)"
              ] })
            }
          )
        ] }),
        isGenerating && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "p-8 holographic-card border-neon-magenta/40 text-center mb-8",
            "data-ocid": "neural_branding.loading_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Atom, { className: "w-12 h-12 text-neon-magenta mx-auto quantum-spin mb-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xl font-bold font-orbitron text-neon-magenta", children: "Neural Networks Processing..." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2", children: "Generating 5 unique holographic brand variants" })
            ]
          }
        ),
        logos.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "neural_branding.success_state", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-orbitron text-neon-magenta", children: "Your Brand Kit" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-dark-green/20 text-dark-green border-dark-green/40", children: "5 Variants Ready" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-5 gap-4", children: logos.map((svg, i) => {
            const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
            const colorLabel = colors[i] ?? "#00FFE0";
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "group relative rounded-xl border border-neon-magenta/20 hover:border-neon-magenta bg-card/30 p-3 transition-all hover:shadow-neon-magenta",
                "data-ocid": `neural_branding.logo.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: dataUrl,
                      alt: `Logo variant ${i + 1}`,
                      className: "w-full aspect-square"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      onClick: () => downloadSvg(svg, i),
                      className: "w-full mt-2 bg-neon-magenta/20 text-neon-magenta border border-neon-magenta/40 hover:bg-neon-magenta/30 text-xs",
                      "data-ocid": `neural_branding.download_button.${i + 1}`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "w-3 h-3 mr-1" }),
                        " SVG"
                      ]
                    }
                  )
                ]
              },
              colorLabel
            );
          }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 text-center text-sm text-muted-foreground", children: [
            "Total brands created:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-neon-magenta font-bold", children: brands.length * 5 })
          ] })
        ] })
      ]
    }
  );
}
export {
  NeuralBrandingForge as default
};
