import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Map as MapIcon, Plus, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateRoadmap } from "../hooks/useQueries";

interface RoadmapCreatorProps {
  onBack: () => void;
}

export default function RoadmapCreator({ onBack }: RoadmapCreatorProps) {
  const [projectName, setProjectName] = useState("");
  const [phases, setPhases] = useState<string[]>([""]);
  const [timeline, setTimeline] = useState("");
  const [milestones, setMilestones] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  const createRoadmap = useCreateRoadmap();

  const addPhase = () => {
    setPhases([...phases, ""]);
  };

  const removePhase = (index: number) => {
    setPhases(phases.filter((_, i) => i !== index));
  };

  const updatePhase = (index: number, value: string) => {
    const newPhases = [...phases];
    newPhases[index] = value;
    setPhases(newPhases);
  };

  const handleGenerate = () => {
    if (!projectName || phases.filter((p) => p.trim()).length === 0) {
      toast.error("Please fill in project name and at least one phase");
      return;
    }

    setShowPreview(true);
    toast.success("Roadmap preview generated!");
  };

  const handleSave = async () => {
    if (!showPreview) {
      toast.error("Please generate preview first");
      return;
    }

    try {
      await createRoadmap.mutateAsync({
        projectName,
        phases: phases.filter((p) => p.trim()),
        timeline,
        milestones,
      });
      toast.success("Roadmap saved successfully!");
      setProjectName("");
      setPhases([""]);
      setTimeline("");
      setMilestones("");
      setShowPreview(false);
    } catch (error) {
      toast.error("Failed to save roadmap");
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Button
        onClick={onBack}
        variant="ghost"
        className="mb-6 text-cyan hover:text-magenta transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-cyan to-magenta">
            Roadmap Creator
          </h1>
          <p className="text-muted-foreground">
            Build an interactive timeline for your project milestones
          </p>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-cyan/30">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="projectName" className="text-foreground">
                Project Name *
              </Label>
              <Input
                id="projectName"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g., QuantumChain"
                className="bg-background/50 border-cyan/30 focus:border-cyan"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-foreground">Roadmap Phases *</Label>
                <Button
                  onClick={addPhase}
                  size="sm"
                  variant="outline"
                  className="border-cyan/30 text-cyan hover:bg-cyan/10"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Phase
                </Button>
              </div>

              {phases.map((phase, index) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: phases array uses index for stable input keys
                <div key={index} className="flex gap-2">
                  <Input
                    value={phase}
                    onChange={(e) => updatePhase(index, e.target.value)}
                    placeholder={`Phase ${index + 1}: e.g., Q1 2025 - Platform Launch`}
                    className="bg-background/50 border-cyan/30 focus:border-cyan"
                  />
                  {phases.length > 1 && (
                    <Button
                      onClick={() => removePhase(index)}
                      size="icon"
                      variant="ghost"
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeline" className="text-foreground">
                Timeline Overview
              </Label>
              <Textarea
                id="timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                placeholder="Describe the overall timeline and duration..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="milestones" className="text-foreground">
                Key Milestones
              </Label>
              <Textarea
                id="milestones"
                value={milestones}
                onChange={(e) => setMilestones(e.target.value)}
                placeholder="List important milestones and achievements..."
                className="bg-background/50 border-cyan/30 focus:border-cyan min-h-24"
              />
            </div>

            <Button
              onClick={handleGenerate}
              className="w-full bg-gradient-to-r from-cyan to-magenta hover:shadow-neon-cyan transition-all duration-300"
            >
              <MapIcon className="w-4 h-4 mr-2" />
              Generate Roadmap
            </Button>
          </div>
        </Card>

        {showPreview && (
          <Card className="p-6 bg-card/50 backdrop-blur-sm border-magenta/30">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold font-orbitron text-magenta">
                  Roadmap Preview
                </h3>
                <Button
                  onClick={handleSave}
                  disabled={createRoadmap.isPending}
                  className="bg-gradient-to-r from-gold to-magenta hover:shadow-neon-gold"
                >
                  {createRoadmap.isPending ? "Saving..." : "Save Roadmap"}
                </Button>
              </div>

              <div className="space-y-4">
                <h4 className="text-2xl font-bold text-cyan">{projectName}</h4>

                <div className="relative pl-8 space-y-6">
                  <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan via-magenta to-gold" />

                  {phases
                    .filter((p) => p.trim())
                    .map((phase, index) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: filtered view list
                      <div key={index} className="relative">
                        <div className="absolute -left-6 top-1 w-4 h-4 rounded-full bg-cyan shadow-neon-cyan" />
                        <div className="bg-background/50 p-4 rounded-lg border border-cyan/20">
                          <p className="text-foreground font-medium">{phase}</p>
                        </div>
                      </div>
                    ))}
                </div>

                {timeline && (
                  <div className="mt-6 p-4 bg-background/50 rounded-lg border border-magenta/20">
                    <h5 className="text-magenta font-bold mb-2">Timeline</h5>
                    <p className="text-foreground whitespace-pre-wrap">
                      {timeline}
                    </p>
                  </div>
                )}

                {milestones && (
                  <div className="p-4 bg-background/50 rounded-lg border border-gold/20">
                    <h5 className="text-gold font-bold mb-2">Key Milestones</h5>
                    <p className="text-foreground whitespace-pre-wrap">
                      {milestones}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
