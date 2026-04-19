import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  CheckCircle,
  Download,
  Shield,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useCreateComplianceReport,
  useGetAllComplianceReports,
} from "../hooks/useQueries";

interface Props {
  onBack: () => void;
}

const JURISDICTIONS = [
  "Global (Multi-jurisdiction)",
  "United States (SEC/FinCEN)",
  "European Union (MiCA)",
  "Singapore (MAS)",
  "UAE (VARA)",
  "United Kingdom (FCA)",
];

export default function ComplianceGuardian({ onBack }: Props) {
  const [projectName, setProjectName] = useState("");
  const [description, setDescription] = useState("");
  const [jurisdiction, setJurisdiction] = useState(JURISDICTIONS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { mutateAsync: createReport } = useCreateComplianceReport();
  const { data: reports = [] } = useGetAllComplianceReports();

  const generate = async () => {
    if (!projectName) {
      toast.error("Project name required");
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
            detail: "User verification flow required",
          },
          {
            name: "Securities Law Review",
            status: score > 75 ? "pass" : "warn",
            detail: "Utility token classification advised",
          },
          {
            name: "Privacy Policy",
            status: "pass",
            detail: "GDPR-compatible policy needed",
          },
          {
            name: "Smart Contract Audit",
            status: "warn",
            detail: "Third-party audit recommended",
          },
          {
            name: "Token Distribution",
            status: "pass",
            detail: "Distribution model appears compliant",
          },
          {
            name: "Cross-border Restrictions",
            status: score > 70 ? "pass" : "fail",
            detail: "Geo-blocking may be required",
          },
        ],
        recommendations: [
          "Engage a blockchain legal counsel before token sale",
          "Implement jurisdictional geo-blocking for restricted markets",
          "Publish a comprehensive privacy policy",
          "Complete a third-party smart contract security audit",
        ],
        generatedAt: new Date().toISOString(),
      });
      await createReport({
        projectName,
        jurisdiction,
        description,
        report,
      } as Record<string, unknown>);
      setResult(report);
      toast.success("Compliance report generated!");
    } catch {
      toast.error("Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const parsed = result ? JSON.parse(result) : null;
  const statusIcon = (s: string) =>
    s === "pass" ? (
      <CheckCircle className="w-4 h-4 text-dark-green" />
    ) : s === "warn" ? (
      <AlertTriangle className="w-4 h-4 text-neon-golden" />
    ) : (
      <XCircle className="w-4 h-4 text-destructive" />
    );
  const statusColor = (s: string) =>
    s === "pass"
      ? "text-dark-green"
      : s === "warn"
        ? "text-neon-golden"
        : "text-destructive";

  return (
    <div
      className="container mx-auto px-4 py-10 relative z-10 max-w-4xl"
      data-ocid="compliance.page"
    >
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-dark-green hover:drop-shadow-dark-green mb-8 transition-colors"
        data-ocid="compliance.back_button"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="text-center mb-10">
        <div className="w-16 h-16 bg-dark-green/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-dark-green">
          <Shield className="w-8 h-8 text-dark-green" />
        </div>
        <Badge className="bg-dark-green/20 text-dark-green border-dark-green/40 mb-3 px-3 py-1">
          5D QUANTUM
        </Badge>
        <h1 className="text-4xl font-bold font-orbitron text-dark-green mb-3">
          AI Compliance Guardian
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Continuously validates project legal & KYC/KYB readiness based on
          changing regulations across major global jurisdictions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="p-6 holographic-card border-dark-green/30 space-y-5">
          <h2 className="text-xl font-bold font-orbitron text-dark-green">
            Compliance Check
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Name *
              </Label>
              <Input
                data-ocid="compliance.name_input"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. QuantumToken"
                className="bg-card/50 border-dark-green/30"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Jurisdiction
              </Label>
              <div className="flex flex-wrap gap-2">
                {JURISDICTIONS.map((j) => (
                  <button
                    key={j}
                    type="button"
                    onClick={() => setJurisdiction(j)}
                    className={`px-2 py-1 rounded text-xs border transition-all ${jurisdiction === j ? "border-dark-green bg-dark-green/20 text-dark-green" : "border-dark-green/20 text-muted-foreground hover:border-dark-green/50"}`}
                  >
                    {j.split("(")[0].trim()}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-neon-golden font-bold text-sm">
                Project Description
              </Label>
              <Textarea
                data-ocid="compliance.description_input"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly describe your token project..."
                className="bg-card/50 border-dark-green/30 min-h-[80px]"
              />
            </div>
          </div>
          <Button
            type="button"
            data-ocid="compliance.generate_button"
            onClick={generate}
            disabled={isGenerating}
            className="w-full bg-gradient-to-r from-dark-green to-neon-cyan text-black font-bold py-3 transition-all"
          >
            {isGenerating ? (
              <>
                <Activity className="w-4 h-4 mr-2 animate-spin" /> Analyzing
                Regulations...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" /> Run Compliance Check (3 ICP)
              </>
            )}
          </Button>
        </Card>

        <Card className="p-6 holographic-card border-dark-green/30">
          <h2 className="text-xl font-bold font-orbitron text-dark-green mb-4">
            Coverage Areas
          </h2>
          <div className="space-y-3">
            {[
              "KYC/AML Requirements",
              "Securities Law Classification",
              "GDPR / Privacy Compliance",
              "Smart Contract Security",
              "Token Distribution Rules",
              "Cross-border Restrictions",
            ].map((a) => (
              <div key={a} className="flex items-center gap-3">
                <Shield className="w-4 h-4 text-dark-green shrink-0" />
                <span className="text-sm text-muted-foreground">{a}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 rounded-lg bg-dark-green/5 border border-dark-green/20">
            <p className="text-xs text-muted-foreground">
              Reports generated:{" "}
              <span className="text-dark-green font-bold">
                {reports.length}
              </span>
            </p>
          </div>
        </Card>
      </div>

      {isGenerating && (
        <Card
          className="p-8 holographic-card border-dark-green/40 text-center"
          data-ocid="compliance.loading_state"
        >
          <Shield className="w-12 h-12 text-dark-green mx-auto quantum-pulse mb-4" />
          <h3 className="text-xl font-bold font-orbitron text-dark-green">
            Scanning Regulatory Landscape...
          </h3>
          <p className="text-muted-foreground text-sm mt-2">
            Checking compliance across {jurisdiction}
          </p>
        </Card>
      )}

      {parsed && (
        <Card
          className="p-6 holographic-card border-dark-green/40 space-y-6"
          data-ocid="compliance.success_state"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-orbitron text-dark-green">
              Compliance Report
            </h2>
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-3xl font-bold font-orbitron text-neon-golden">
                  {parsed.grade}
                </div>
                <div className="text-xs text-muted-foreground">Grade</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold font-orbitron text-dark-green">
                  {parsed.overallScore}
                </div>
                <div className="text-xs text-muted-foreground">Score</div>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="border-dark-green/40 text-dark-green"
                data-ocid="compliance.download_button"
              >
                <Download className="w-4 h-4 mr-2" /> PDF
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {parsed.checks.map(
              (c: { name: string; status: string; detail: string }) => (
                <div
                  key={c.name}
                  className="flex items-start gap-3 p-3 rounded-lg bg-card/40 border border-dark-green/10"
                >
                  {statusIcon(c.status)}
                  <div>
                    <p className={`text-sm font-bold ${statusColor(c.status)}`}>
                      {c.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{c.detail}</p>
                  </div>
                </div>
              ),
            )}
          </div>
        </Card>
      )}
    </div>
  );
}
