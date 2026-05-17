import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StepWizard } from "@/components/features/cases/StepWizard";
import { ArcGISMap } from "@/components/features/maps/ArcGISMap";
import { UNE_ENGINEER_WORKFLOW_STEPS, DIAGRAM_SUMMARY, MOCK_BOQ_DATA } from "@/config";
import { Textarea } from "@/components/ui/textarea";

export default function UNECaseMap() {
  const { caseId } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [note, setNote] = useState("");
  const [boqGenerated, setBoqGenerated] = useState(false);

  const handleStepChange = (step: number) => {
    if (step >= 1 && step <= UNE_ENGINEER_WORKFLOW_STEPS.length) {
      setCurrentStep(step);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate("/une/dashboard");
    }
  };

  const handleNext = () => {
    if (currentStep < UNE_ENGINEER_WORKFLOW_STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleGenerateBOQ = () => {
    setBoqGenerated(true);
  };

  const handleShareWithHOS = () => {
    // Share with Head of Section
    navigate("/une/dashboard");
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground flex-shrink-0">
        <span
          className="hover:text-primary cursor-pointer"
          onClick={() => navigate("/une/dashboard")}
        >
          Cases
        </span>
        <span>/</span>
        <span className="text-foreground font-medium">Case ID: {caseId}</span>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
        {/* Left Panel - Step Content */}
        <Card className="lg:col-span-1 flex flex-col min-h-0">
          <CardHeader className="pb-2 flex-shrink-0">
            {currentStep === 1 && (
              <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                View Diagram
              </Button>
            )}
            {currentStep === 2 && (
              <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                Generate BOQ
              </Button>
            )}
            {currentStep === 3 && (
              <Button className="w-full bg-primary hover:bg-primary/90 gap-2">
                <Send className="h-4 w-4" />
                Head Of Section Approval
              </Button>
            )}
          </CardHeader>

          <CardContent className="space-y-4 flex-1 overflow-auto custom-scrollbar">
            {/* Step Wizard */}
            <StepWizard
              steps={UNE_ENGINEER_WORKFLOW_STEPS}
              currentStep={currentStep}
              onStepClick={handleStepChange}
            />

            {/* Step 1 - View Diagram */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <h3 className="font-semibold text-primary">Diagram Summary</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="px-3 py-2 text-left font-medium">PSS</th>
                      <th className="px-3 py-2 text-left font-medium">SS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DIAGRAM_SUMMARY.map((item, index) => (
                      <tr key={index} className="border-b border-border">
                        <td className="px-3 py-2 text-xs">{item.label}</td>
                        <td className="px-3 py-2 text-xs">{item.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Step 2 - Generate BOQ */}
            {currentStep === 2 && !boqGenerated && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Click the button below to automatically generate a BOQ report from the approved drawing
                </p>
                <Button
                  onClick={handleGenerateBOQ}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  Generate BOQ
                </Button>
              </div>
            )}

            {currentStep === 2 && boqGenerated && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Note if needed:</label>
                  <Textarea
                    placeholder="Add any notes here..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-muted">
                        <th className="px-2 py-2 text-left font-medium border">Type</th>
                        <th className="px-2 py-2 text-left font-medium border">Qty</th>
                        <th className="px-2 py-2 text-left font-medium border">Unit</th>
                        <th className="px-2 py-2 text-left font-medium border">Material</th>
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_BOQ_DATA.map((section) =>
                        section.items.length > 0 ? (
                          section.items.map((item, idx) => (
                            <tr key={`${section.type}-${idx}`} className="border-b">
                              <td className="px-2 py-2 border">{idx === 0 ? section.type : ""}</td>
                              <td className="px-2 py-2 border">{item.qty}</td>
                              <td className="px-2 py-2 border">{item.unit}</td>
                              <td className="px-2 py-2 border text-xs leading-tight">{item.material}</td>
                            </tr>
                          ))
                        ) : (
                          <tr key={section.type}>
                            <td className="px-2 py-2 border">{section.type}</td>
                            <td colSpan={3} className="px-2 py-2 border text-muted-foreground">—</td>
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Step 3 - Share */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Click the button below to automatically forward the BOQ approved by the UNE engineer for final approval by the Head of Section.
                </p>
                <Button
                  onClick={handleShareWithHOS}
                  className="w-full bg-primary hover:bg-primary/90 gap-2"
                >
                  <Send className="h-4 w-4" />
                  Send for Head Of Section Approval
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Right Panel - Map */}
        <Card className="lg:col-span-2 flex flex-col min-h-0">
          <CardContent className="p-0 flex-1">
            <ArcGISMap className="h-full min-h-[500px]" />
          </CardContent>
        </Card>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between flex-shrink-0">
        <Button variant="outline" onClick={handleBack} className="gap-2">
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        {currentStep < UNE_ENGINEER_WORKFLOW_STEPS.length && (
          <Button onClick={handleNext} className="gap-2">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
