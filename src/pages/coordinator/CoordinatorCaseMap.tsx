import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Check, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StepWizard } from "@/components/features/cases/StepWizard";
import { ArcGISMap } from "@/components/features/maps/ArcGISMap";
import { COORDINATOR_WORKFLOW_STEPS, ZONES, TEAMS } from "@/config";

export default function CoordinatorCaseMap() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [locationType, setLocationType] = useState("rural");
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [krooki, setKrooki] = useState("033440949847762525");
  const [showPSS, setShowPSS] = useState(false);
  const [showVDSS, setShowVDSS] = useState(false);
  const [showFeeders, setShowFeeders] = useState(false);

  const handleConfirmAndClose = () => {
    // Would submit to API
    navigate("/coordinator/dashboard");
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Insert Location
            </h3>

            <div className="space-y-3">
              <div>
                <Label htmlFor="krooki">krooki:</Label>
                <div className="flex gap-2">
                  <Input
                    id="krooki"
                    value={krooki}
                    onChange={(e) => setKrooki(e.target.value)}
                    className="font-mono"
                  />
                  <Button variant="outline" size="sm">
                    Run
                  </Button>
                </div>
              </div>

              <Button variant="outline" size="sm" className="gap-2">
                <MapPin className="h-4 w-4" />
                Change The Location
              </Button>

              <RadioGroup value={locationType} onValueChange={setLocationType}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="rural" id="rural" />
                  <Label htmlFor="rural">Rural</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="planned" id="planned" />
                  <Label htmlFor="planned">Planned</Label>
                </div>
              </RadioGroup>

              <Button className="w-full gap-2 bg-primary">
                <Check className="h-4 w-4" />
                Confirm Location
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Assigned Team
            </h3>

            <div className="space-y-4">
              <div>
                <Label htmlFor="zone">Zone:</Label>
                <Select value={selectedZone} onValueChange={setSelectedZone}>
                  <SelectTrigger className="bg-card">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="all">All</SelectItem>
                    {ZONES.map((zone) => (
                      <SelectItem key={zone} value={zone}>
                        {zone}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="team">Team:</Label>
                <Select value={selectedTeam} onValueChange={setSelectedTeam}>
                  <SelectTrigger className="bg-card">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover z-50">
                    <SelectItem value="all">All</SelectItem>
                    {TEAMS.map((team) => (
                      <SelectItem key={team} value={team}>
                        {team}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleConfirmAndClose}
                disabled={!selectedZone || !selectedTeam}
              >
                <Check className="h-4 w-4" />
                Confirm & Close Case
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg lg:text-xl font-semibold text-primary">
            Coordinator Case Map
          </CardTitle>
          {caseId && (
            <p className="text-xs text-muted-foreground">Case ID: {caseId}</p>
          )}
        </CardHeader>
      </Card>

      {/* Breadcrumb */}

      {/* Step Wizard */}
      <Card>
        <CardContent className="py-4">
          <StepWizard
            steps={COORDINATOR_WORKFLOW_STEPS}
            currentStep={currentStep}
            onStepClick={setCurrentStep}
          />
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Panel - Controls */}
        <Card className="lg:col-span-1">
          <CardContent className="p-4">
            {renderStepContent()}

            {/* Navigation */}
            <div className="flex gap-2 mt-6">
              <Button
                variant="outline"
                onClick={() =>
                  currentStep === 1
                    ? navigate("/coordinator/dashboard")
                    : setCurrentStep(1)
                }
                className="flex-1 gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                {currentStep === 1 ? "Back to List" : "Back"}
              </Button>
              {currentStep === 1 && (
                <Button
                  onClick={() => setCurrentStep(2)}
                  className="flex-1 gap-2 bg-primary"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right Panel - Map */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="pss"
                    checked={showPSS}
                    onCheckedChange={(checked) =>
                      setShowPSS(checked as boolean)
                    }
                  />
                  <Label htmlFor="pss">PSS</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="vdss"
                    checked={showVDSS}
                    onCheckedChange={(checked) =>
                      setShowVDSS(checked as boolean)
                    }
                  />
                  <Label htmlFor="vdss">VDSS</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="feeders"
                    checked={showFeeders}
                    onCheckedChange={(checked) =>
                      setShowFeeders(checked as boolean)
                    }
                  />
                  <Label htmlFor="feeders">Feeders</Label>
                </div>
              </div>
            </CardHeader>
            <CardContent className="h-[calc(100%-60px)] p-2">
              <ArcGISMap className="h-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
