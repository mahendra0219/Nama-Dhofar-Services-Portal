import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Check, ChevronRight, ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Dialog } from "@/components/ui/dialog";
import { CaseStatus, STATUS_COLORS } from "@/config";
import LocationIcon from "@/assets/Coordinator/Location.svg";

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
  const colorClass = STATUS_COLORS[status] || "bg-muted";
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
              <div className="flex items-center justify-between gap-2">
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
                <img src={LocationIcon} alt="Location" className="h-4 w-4" />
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
              <div className="w-full flex items-center justify-center gap-2">
                <Button variant="outline" className="w-[50%] gap-2">
                  Confirm Location
                </Button>
              </div>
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

              <div className="w-full flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  className="w-[50%] gap-2"
                  onClick={() => handleConfirmAndClose()}
                  // disabled={!selectedZone || !selectedTeam}
                >
                  Confirm & Close Case
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          {caseId && (
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => navigate("/coordinator/dashboard")}
            >
              <div className="text-s text-primary underline">Cases /</div>
              <div className={`h-3 w-3 ${colorClass} rounded-full`}></div>
              <div className="text-xs text-muted-foreground">
                Case ID: {caseId}
              </div>
            </div>
          )}
        </CardHeader>
      </Card>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4">
        {/* Left Panel - Controls */}
        <Card className="lg:col-span-1">
          <CardContent className="p-4 h-[75vh] flex flex-col justify-between">
            {renderStepContent()}

            {/* Navigation */}
            <div className="flex gap-2 mt-6">
              {/* <Button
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
              </Button> */}
              {currentStep === 1 && (
                <div className="w-full flex items-center justify-end gap-2">
                  <Button
                    onClick={() => setCurrentStep(2)}
                    className="flex-2 w-[120px] gap-2 bg-primary"
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Right Panel - Map */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardContent className="h-[calc(100%-60px)] p-2">
              <div className="relative top-[2%] z-10">
                <StepWizard
                  steps={COORDINATOR_WORKFLOW_STEPS}
                  currentStep={currentStep}
                  onStepClick={setCurrentStep}
                />
              </div>
              <div className="flex items-center gap-4 relative left-[1%] top-[5%] z-10 w-[30%]">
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
              <ArcGISMap className="h-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
