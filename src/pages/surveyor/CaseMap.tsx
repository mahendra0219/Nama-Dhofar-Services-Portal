import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  MapPin,
  RefreshCw,
  Check,
  Radio,
  ChevronRight,
  ChevronLeft,
  Upload,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { StepWizard } from "@/components/features/cases/StepWizard";
import { ArcGISMap } from "@/components/features/maps/ArcGISMap";
import { WORKFLOW_STEPS } from "@/config";

export default function CaseMap() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [locationType, setLocationType] = useState("rural");
  const [location, setLocation] = useState({ lat: 17.0151, lng: 54.0924 });

  // Step-specific state
  const [krooki, setKrooki] = useState("033440949847762525");
  const [requestedLoad, setRequestedLoad] = useState("1.5");
  const [bufferDistance, setBufferDistance] = useState("1.5");
  const [networkRadius, setNetworkRadius] = useState("40");
  const [isNetworkFeasible, setIsNetworkFeasible] = useState<boolean | null>(
    null,
  );
  const [showPSS, setShowPSS] = useState(false);
  const [showVDSS, setShowVDSS] = useState(false);
  const [showFeeders, setShowFeeders] = useState(false);

  const handleLocationSelect = (newLocation: { lat: number; lng: number }) => {
    setLocation(newLocation);
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate("/dashboard");
    }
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

              <Button className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Check className="h-4 w-4" />
                Confirm Location
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Check Load</h3>

            <div className="space-y-3">
              <div>
                <Label>Requested Load (MW)</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={requestedLoad}
                    onChange={(e) => setRequestedLoad(e.target.value)}
                    step="0.1"
                  />
                  <Button variant="outline" size="sm">
                    Run
                  </Button>
                </div>
              </div>

              <div className="p-3 bg-accent rounded-lg">
                <p className="text-sm font-medium">Calculated Load Category:</p>
                <p className="text-lg font-semibold">Less Than 2.5 MW</p>
              </div>

              <div className="flex items-center gap-2 p-3 bg-status-approved/10 rounded-lg">
                <Check className="h-5 w-5 text-status-approved" />
                <p className="text-sm">
                  Load is within allowed limit, Please click on next to proceed
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Check Distance
            </h3>

            <div className="space-y-3">
              <div>
                <Label>Buffer Distance: {bufferDistance} Km</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={bufferDistance}
                    onChange={(e) => setBufferDistance(e.target.value)}
                    step="0.1"
                  />
                  <Button variant="outline" size="sm">
                    Run
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-status-approved/10 rounded-lg">
                <Check className="h-5 w-5 text-status-approved" />
                <p className="text-sm">
                  A network is available within the buffering distance. Please
                  click on next to proceed
                </p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Network Availability
            </h3>

            <div className="space-y-3">
              <div>
                <Label>Network Search Radius: {networkRadius} M</Label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={networkRadius}
                    onChange={(e) => setNetworkRadius(e.target.value)}
                  />
                  <Button variant="outline" size="sm">
                    Run
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-status-rejected/10 rounded-lg">
                <RefreshCw className="h-5 w-5 text-status-rejected" />
                <p className="text-sm">
                  Network is not available, Please click on next to proceed
                </p>
              </div>

              <div>
                <Label>Case Type:</Label>
                <p className="text-sm font-medium">Initial Connection</p>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Feasibility Analysis
            </h3>

            <div className="space-y-3">
              <div>
                <Label>Network Search Radius:</Label>
                <p className="text-sm font-medium">{networkRadius} M</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label>Available Capacity (MW):</Label>
                  <p className="text-sm font-medium">1.8</p>
                </div>
                <div>
                  <Label>Requested Load (MW):</Label>
                  <p className="text-sm font-medium">3</p>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 bg-status-rejected/10 rounded-lg">
                <RefreshCw className="h-5 w-5 text-status-rejected" />
                <p className="text-sm">Network is not feasible</p>
              </div>

              <div>
                <Label>Case Type:</Label>
                <p className="text-sm font-medium">Initial Connection</p>
              </div>

              <div className="flex items-center gap-2">
                <Checkbox id="feasibility" />
                <Label htmlFor="feasibility">Site feasibility study</Label>
              </div>

              <div className="space-y-2">
                <Label>Is Network Feasible</Label>
                <div className="flex gap-4">
                  <Button
                    variant={isNetworkFeasible === true ? "default" : "outline"}
                    size="sm"
                    onClick={() => setIsNetworkFeasible(true)}
                    className={
                      isNetworkFeasible === true ? "bg-status-approved" : ""
                    }
                  >
                    Yes
                  </Button>
                  <Button
                    variant={
                      isNetworkFeasible === false ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setIsNetworkFeasible(false)}
                    className={
                      isNetworkFeasible === false ? "bg-status-rejected" : ""
                    }
                  >
                    No
                  </Button>
                </div>
              </div>

              <div>
                <Label>Network Feasible file</Label>
                <Button variant="outline" size="sm" className="gap-2 mt-1">
                  <Upload className="h-4 w-4" />
                  Browse
                </Button>
              </div>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">
              Initial Connection
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-2 p-3 bg-accent rounded-lg">
                <Radio className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">
                  Find Electricity Source:
                </span>
              </div>

              <Button className="w-full gap-2 bg-primary">
                <RefreshCw className="h-4 w-4" />
                Run Source Finder
              </Button>

              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  Run the source finder to locate available electricity sources
                </p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm bg-white px-4 py-2 rounded-md">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-muted-foreground hover:text-foreground"
        >
          Cases
        </button>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary" />
          Case ID: {caseId}
        </span>
      </div>

      {/* Step Wizard */}
      <Card
        style={{
          position: "absolute",
          zIndex: 9,
          left: "25%",
          top: "7%",
          width: "73.5%",
        }}
      >
        <CardContent className="py-4">
          <StepWizard
            steps={WORKFLOW_STEPS}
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
                onClick={handleBack}
                className="flex-1 gap-2"
              >
                <ChevronLeft className="h-4 w-4" />
                {currentStep === 1 ? "Back to List" : "Back"}
              </Button>
              <Button
                onClick={handleNext}
                disabled={currentStep === 6}
                className="flex-1 gap-2 bg-primary"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Right Panel - Map */}
        <div className="lg:col-span-3">
          <Card className="h-[80vh]">
            <CardHeader className="pb-2">
              <div
                className="flex items-center gap-4"
                style={{
                  position: "absolute",
                  top: "11rem",
                  left: "23rem",
                  zIndex: 99999,
                  paddingLeft: "1rem",
                }}
              >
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
            <CardContent className="h-[95%] p-2">
              <ArcGISMap
                onLocationSelect={handleLocationSelect}
                showBuffer={currentStep >= 3}
                bufferRadius={parseFloat(bufferDistance) * 1000}
                showNetwork={currentStep >= 4}
                className="h-full"
              />
            </CardContent>
          </Card>

          {/* Map Tools Sidebar (simplified) */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-1 z-10">
            {/* Map tools would go here */}
          </div>
        </div>
      </div>
    </div>
  );
}
