import { useState } from "react";
import ReactECharts from "echarts-for-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilterBar } from "@/components/features/filters/FilterBar";
import {
  REPORT_STATS,
  RECENT_ACTIVITY,
  STATUS_FILTERS,
  TYPE_FILTERS,
} from "@/config";
import {
  FileSpreadsheet,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";
import TotalCases from "@/assets/Coordinator/TotalCases.svg";
import AssignedCases from "@/assets/Coordinator/AssignedCases.svg";
import NewCases from "@/assets/Coordinator/NewCases.svg";
import ForwaredUNECases from "@/assets/Coordinator/ForwaredUNECases.svg";
import CompletedCases from "@/assets/Coordinator/CompletedCases.svg";
import { Button } from "@/components/ui/button";
import exportIcon from "@/assets/Coordinator/Export.svg";

export default function CasesReport() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Cases");
  const [typeFilter, setTypeFilter] = useState("All");
  const [sentToCCMB, setSentToCCMB] = useState("All");
  const [ccmbCompleted, setCCMBCompleted] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Donut chart for Cases by Status
  const statusChartOption = {
    tooltip: {
      trigger: "item",
    },
    legend: {
      orient: "vertical",
      right: "5%",
      top: "center",
    },
    series: [
      {
        name: "Cases by Status",
        type: "pie",
        radius: ["40%", "60%"],
        center: ["25%", "50%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "center",
          formatter: () => `${REPORT_STATS.totalCases}`,
          fontSize: 24,
          fontWeight: "bold",
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: "bold",
          },
        },
        data: [
          {
            value: REPORT_STATS.casesByStatus.inProgress,
            name: "In Progress",
            itemStyle: { color: "hsl(300, 35%, 45%)" },
          },
          {
            value: REPORT_STATS.casesByStatus.canceled,
            name: "Canceled",
            itemStyle: { color: "hsl(0, 85%, 50%)" },
          },
          {
            value: REPORT_STATS.casesByStatus.unsupportedCase,
            name: "Unsupported Case",
            itemStyle: { color: "hsl(85, 60%, 45%)" },
          },
          {
            value: REPORT_STATS.casesByStatus.submitted,
            name: "Submitted",
            itemStyle: { color: "hsl(210, 80%, 55%)" },
          },
        ],
      },
    ],
  };
  // Bar chart for Cases by Months
  const monthlyChartOption = {
    tooltip: {
      trigger: "axis",
    },
    grid: {
      left: "center", // Centers the grid horizontally
      top: "5%", // Centers the grid vertically
      width: "80%", // Restricts width to allow centering visibility
      height: "50%", // Restricts height to allow centering visibility
      containLabel: true, // Ensures X/Y axis text doesn't overflow
    },
    xAxis: {
      type: "category",
      data: REPORT_STATS.casesByMonth.map((m) => m.month),
      axisLabel: {
        color: "hsl(270, 10%, 45%)",
      },
    },
    yAxis: {
      type: "value",
      max: 200,
      axisLabel: {
        color: "hsl(270, 10%, 45%)",
      },
    },
    series: [
      {
        data: REPORT_STATS.casesByMonth.map((m) => ({
          value: m.count,
          itemStyle: { color: "hsl(300, 35%, 45%)" },
        })),
        type: "bar",
        barWidth: "40%",
      },
    ],
  };

  // Donut chart for Approval Status
  const approvalChartOption = {
    tooltip: {
      trigger: "item",
    },
    legend: {
      orient: "vertical",
      right: "5%",
      top: "center",
    },
    series: [
      {
        name: "Approval Status",
        type: "pie",
        radius: ["40%", "60%"],
        center: ["25%", "50%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "center",
          formatter: () =>
            `${REPORT_STATS.casesByApprovalStatus.pending + REPORT_STATS.casesByApprovalStatus.approved + REPORT_STATS.casesByApprovalStatus.rejected}`,
          fontSize: 24,
          fontWeight: "bold",
        },
        data: [
          {
            value: REPORT_STATS.casesByApprovalStatus.pending,
            name: "Submitted (Pending)",
            itemStyle: { color: "hsl(210, 80%, 55%)" },
          },
          {
            value: REPORT_STATS.casesByApprovalStatus.approved,
            name: "Submitted (Approved)",
            itemStyle: { color: "hsl(142, 70%, 45%)" },
          },
          {
            value: REPORT_STATS.casesByApprovalStatus.rejected,
            name: "Submitted (Rejected)",
            itemStyle: { color: "hsl(0, 75%, 55%)" },
          },
        ],
      },
    ],
  };

  // Donut chart for Cases by Load
  const loadChartOption = {
    tooltip: {
      trigger: "item",
    },
    legend: {
      orient: "vertical",
      right: "5%",
      top: "center",
    },
    series: [
      {
        name: "Cases by Load",
        type: "pie",
        radius: ["40%", "60%"],
        center: ["25%", "50%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "center",
          formatter: () => `${REPORT_STATS.totalCases}`,
          fontSize: 24,
          fontWeight: "bold",
        },
        data: [
          {
            value: REPORT_STATS.casesByLoad["Less Than 1 MW"],
            name: "Less Than 1 MW",
            itemStyle: { color: "hsl(300, 35%, 45%)" },
          },
          {
            value: REPORT_STATS.casesByLoad["1 - 2.5 MW"],
            name: "1 - 2.5 MW",
            itemStyle: { color: "hsl(30, 90%, 55%)" },
          },
          {
            value: REPORT_STATS.casesByLoad["More Than 2.5 MW"],
            name: "More Than 2.5 MW",
            itemStyle: { color: "hsl(142, 70%, 45%)" },
          },
        ],
      },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Unsupported Case":
        return <AlertCircle className="h-4 w-4 text-status-unsupported" />;
      case "Ready To Start":
        return <Clock className="h-4 w-4 text-status-pending" />;
      case "Rejected":
        return <XCircle className="h-4 w-4 text-status-rejected" />;
      case "Submitted":
        return <CheckCircle className="h-4 w-4 text-status-approved" />;
      case "In Progress":
        return <Clock className="h-4 w-4 text-status-assigned" />;
      default:
        return null;
    }
  };
  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setSentToCCMB("All");
    setCCMBCompleted("All");
    setCurrentPage(1);
  };

  return (
    <div
      className="animate-fade-in h-full flex gap-1"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="flex-1 flex flex-col gap-1 min-h-0">
        {/* Filter Bar */}
        <Card className="flex-shrink-0">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg lg:text-xl font-semibold text-primary">
                Approved Cases Report
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-0 p-0">
            <div className="bg-primary text-primary-foreground p-[15px]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {/* Search */}
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg bg-white text-sm text-foreground"
                  />
                </div>

                {/* Date From */}
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-medium text-primary-foreground bg-primary/20 px-3 py-2 rounded-md whitespace-nowrap">
                    Date From
                  </span>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="px-4 py-2 border rounded-lg bg-white text-sm text-foreground w-36"
                  />
                </div>

                {/* Date To */}
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-medium text-primary-foreground bg-primary/20 px-3 py-2 rounded-md whitespace-nowrap">
                    To
                  </span>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="px-4 py-2 border rounded-lg bg-white text-sm text-foreground w-36"
                  />
                </div>

                {/* Sent To CCMB */}
                <select
                  value={sentToCCMB}
                  onChange={(e) => setSentToCCMB(e.target.value)}
                  className="px-4 py-2 border rounded-lg bg-white text-sm text-foreground"
                >
                  <option value="All">Sent To CCMB</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                {/* CCMB Completed */}
                <select
                  value={ccmbCompleted}
                  onChange={(e) => setCCMBCompleted(e.target.value)}
                  className="px-4 py-2 border rounded-lg bg-white text-sm text-foreground"
                >
                  <option value="All">CCMB Completed</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                {/* Send To UNE Eng */}
                <select className="px-4 py-2 border rounded-lg bg-white text-sm text-foreground">
                  <option value="All">Send To UNE Eng</option>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>

                <div className="flex items-center gap-2">
                  <Button className="bg-white text-primary hover:bg-gray-100 text-sm  font-medium">
                    <img src={exportIcon} alt="Export" className="w-4 h-4" />
                  </Button>
                  <Button
                    className="bg-white text-primary hover:bg-gray-100 text-sm font-medium"
                    onClick={() => setCurrentPage(1)}
                  >
                    Apply
                  </Button>

                  <Button
                    variant="ghost"
                    onClick={handleReset}
                    className="text-sm  text-[#A5A5A5] border-white/50 bg-[#E5E5E5]"
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Charts Grid Layout */}
        <div className="flex-1 flex flex-row gap-2 min-h-0">
          {/* Left Sidebar - Stats Cards */}
          <div className="w-60 flex flex-col gap-1 flex-shrink-0 pl-3">
            {/* Total Cases */}
            <Card className="border-[#E3E3E3] border-2">
              <CardContent className="p-[5px]">
                <p className="text-xs text-muted-foreground font-bold">
                  Total Cases
                </p>
                <div className="flex items-center justify-between gap-2 p-[15px]">
                  <img
                    src={TotalCases}
                    alt="Total Cases"
                    className="h-8 w-8 text-primary flex-shrink-0"
                  />
                  <p className="text-xl font-bold">{REPORT_STATS.totalCases}</p>
                </div>
              </CardContent>
            </Card>

            {/* In Progress Cases */}
            <Card className="border-[#E3E3E3] border-2">
              <CardContent className="p-[5px]">
                <p className="text-xs text-muted-foreground font-bold">
                  Assigned Cases
                </p>
                <div className="flex items-center justify-between gap-2 p-[15px]">
                  <img
                    src={AssignedCases}
                    alt="Assigned Cases"
                    className="h-8 w-8 text-primary flex-shrink-0"
                  />

                  <p className="text-xl font-bold">
                    {REPORT_STATS.inProgressCases}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Submitted Cases */}
            <Card className="border-[#E3E3E3] border-2">
              <CardContent className="p-[5px]">
                <p className="text-xs text-muted-foreground font-bold">
                  New Cases
                </p>
                <div className="flex items-center justify-between gap-2 p-[15px]">
                  <img
                    src={NewCases}
                    alt="New Cases"
                    className="h-8 w-8 text-primary flex-shrink-0"
                  />

                  <p className="text-xl font-bold">
                    {REPORT_STATS.submittedCases}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Unsupported Cases */}
            <Card className="border-[#E3E3E3] border-2">
              <CardContent className="p-[5px]">
                <p className="text-xs text-muted-foreground font-bold">
                  Completed In CC&B
                </p>
                <div className="flex items-center justify-between gap-2 p-[15px]">
                  <img
                    src={CompletedCases}
                    alt="Completed In CC&B"
                    className="h-8 w-8 text-primary flex-shrink-0"
                  />

                  <p className="text-xl font-bold">
                    {REPORT_STATS.unsupportedCases}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Ready To Start Cases */}
            <Card className="border-[#E3E3E3] border-2">
              <CardContent className="p-[5px]">
                <p className="text-xs text-muted-foreground font-bold">
                  Forwarded To UNE Engineer
                </p>
                <div className="flex items-center justify-between gap-2 p-[15px]">
                  <img
                    src={ForwaredUNECases}
                    alt="Forwarded To UNE Engineer"
                    className="h-8 w-8 text-primary flex-shrink-0"
                  />
                  <p className="text-xl font-bold">
                    {REPORT_STATS.readyToStartCases}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 flex flex-col gap-2 min-h-0 mb-[10px] mr-[13px]">
            {/* Top Row - 3 Charts */}
            <div className="grid grid-cols-3 gap-2 min-h-0 flex-1">
              {/* Cases by Status */}
              <Card className="min-h-0 flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0">
                  <ReactECharts
                    option={statusChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>

              {/* Cases by Load */}
              <Card className="min-h-0 flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Zone
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts
                    option={loadChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>

              {/* Cases by Months */}
              <Card className="min-h-0 flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Months
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts option={monthlyChartOption} />
                </CardContent>
              </Card>
            </div>

            {/* Bottom Row - 2 Charts + Activity Table */}
            <div className="grid grid-cols-3 gap-2 min-h-0 flex-1">
              {/* Cases by Approval Status */}
              <Card className="min-h-0 flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Team
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts
                    option={approvalChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>

              {/* Cases by Approval Status */}
              <Card className="min-h-0 flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Load
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts
                    option={approvalChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>

              {/* Recent Activity Table - Spans 2 columns */}
              <Card className="min-h-0 overflow-hidden flex flex-col border-[#E3E3E3] border-2">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 overflow-auto min-h-0 flex-1\">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b-2 border-primary sticky top-0 text-primary z-10">
                        <th className="text-left font-semibold py-2 px-2">
                          Case ID
                        </th>
                        <th className="text-left font-semibold py-2 px-2">
                          Load
                        </th>
                        <th className="text-left font-semibold py-2 px-2">
                          Status
                        </th>
                        <th className="text-left font-semibold py-2 px-2">
                          Last Updated
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {RECENT_ACTIVITY.slice(0, 4).map((activity, index) => (
                        <tr key={index} className="border-b hover:bg-accent/50">
                          <td className="py-2 px-2 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                            {activity.caseId}
                          </td>
                          <td className="py-2 px-2">{activity.load}</td>
                          <td className="py-2 px-2">{activity.status}</td>
                          <td className="py-2 px-2">{activity.lastUpdated}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
