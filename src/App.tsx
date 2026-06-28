import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { AppLayout } from "@/components/layout/AppLayout";

// Pages
import Login from "@/pages/auth/Login";
import CasesDashboard from "@/pages/surveyor/CasesDashboard";
import CaseMap from "@/pages/surveyor/CaseMap";
import DrawingApprovals from "@/pages/surveyor/DrawingApprovals";
import CasesReport from "@/pages/surveyor/CasesReport";
import CoordinatorDashboard from "@/pages/coordinator/CoordinatorDashboard";
import CoordinatorCaseMap from "@/pages/coordinator/CoordinatorCaseMap";
import ApprovedCases from "@/pages/coordinator/ApprovedCases";
import CanceledCases from "@/pages/coordinator/CanceledCases";
import ApprovedCasesReport from "@/pages/coordinator/ApprovedCasesReport";
import UNEDashboard from "@/pages/une/UNEDashboard";
import UNECaseMap from "@/pages/une/UNECaseMap";
import BOQApprovals from "@/pages/une/BOQApprovals";
import UNEReport from "@/pages/une/UNEReport";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Login />} />

            {/* Surveyor Routes */}
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<CasesDashboard />} />
              <Route path="/case/:caseId" element={<CaseMap />} />
              <Route path="/approvals" element={<DrawingApprovals />} />
              <Route path="/report" element={<CasesReport />} />
            </Route>

            {/* Coordinator Routes */}
            <Route element={<AppLayout />}>
              <Route
                path="/coordinator/dashboard"
                element={<CoordinatorDashboard />}
              />
              <Route
                path="/coordinator/case/:caseId"
                element={<CoordinatorCaseMap />}
              />
              <Route path="/coordinator/approved" element={<ApprovedCases />} />
              <Route path="/coordinator/canceled" element={<CanceledCases />} />

              <Route
                path="/coordinator/report"
                element={<ApprovedCasesReport />}
              />
            </Route>

            {/* UNE Engineer Routes */}
            <Route element={<AppLayout />}>
              <Route path="/une/dashboard" element={<UNEDashboard />} />
              <Route path="/une/case/:caseId" element={<UNECaseMap />} />
              <Route path="/une/boq-approvals" element={<BOQApprovals />} />
              <Route path="/une/report" element={<UNEReport />} />
            </Route>

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
