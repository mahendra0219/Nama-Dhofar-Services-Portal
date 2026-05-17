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

export default function CasesReport() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Cases");
  const [typeFilter, setTypeFilter] = useState("All");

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
        radius: ["40%", "70%"],
        center: ["35%", "50%"],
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
        radius: ["40%", "70%"],
        center: ["35%", "50%"],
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
        radius: ["40%", "70%"],
        center: ["35%", "50%"],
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

  return (
    <div
      className="animate-fade-in h-full flex gap-1"
      style={{ height: "97%" }}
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
            <div className="bg-primary text-primary-foreground pt-2 pb-2 pl-4 pr-4">
              <FilterBar
                searchValue={searchValue}
                onSearchChange={setSearchValue}
                dateFrom={dateFrom}
                dateTo={dateTo}
                onDateFromChange={setDateFrom}
                onDateToChange={setDateTo}
                statusValue={statusFilter}
                statusOptions={STATUS_FILTERS}
                onStatusChange={setStatusFilter}
                typeValue={typeFilter}
                typeOptions={TYPE_FILTERS}
                onTypeChange={setTypeFilter}
                onApply={() => {}}
                onReset={() => {
                  setSearchValue("");
                  setDateFrom("");
                  setDateTo("");
                  setStatusFilter("All Cases");
                  setTypeFilter("All");
                }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Charts Grid Layout */}
        <div className="flex-1 flex flex-row gap-2 min-h-0">
          {/* Left Sidebar - Stats Cards */}
          <div className="w-60 flex flex-col gap-1 overflow-y-auto custom-scrollbar flex-shrink-0 pl-3">
            {/* Total Cases */}
            <Card>
              <CardContent className="p-7">
                <div className="flex items-center gap-2">
                  <FileSpreadsheet className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Total Cases</p>
                    <p className="text-xl font-bold">
                      {REPORT_STATS.totalCases}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* In Progress Cases */}
            <Card>
              <CardContent className="p-7">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">In Progress</p>
                    <p className="text-xl font-bold">
                      {REPORT_STATS.inProgressCases}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submitted Cases */}
            <Card>
              <CardContent className="p-7">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Submitted</p>
                    <p className="text-xl font-bold">
                      {REPORT_STATS.submittedCases}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Unsupported Cases */}
            <Card>
              <CardContent className="p-7">
                <div className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Unsupported</p>
                    <p className="text-xl font-bold">
                      {REPORT_STATS.unsupportedCases}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Ready To Start Cases */}
            <Card>
              <CardContent className="p-7">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground">Ready</p>
                    <p className="text-xl font-bold">
                      {REPORT_STATS.readyToStartCases}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1 flex flex-col gap-2 min-h-0">
            {/* Top Row - 3 Charts */}
            <div className="grid grid-cols-3 gap-2 min-h-0 flex-1">
              {/* Cases by Status */}
              <Card className="min-h-0 flex flex-col">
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

              {/* Cases by Months */}
              <Card className="min-h-0 flex flex-col">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Months
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts
                    option={monthlyChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>

              {/* Cases by Load */}
              <Card className="min-h-0 flex flex-col">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Load
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 flex-1 overflow-hidden min-h-0\">
                  <ReactECharts
                    option={loadChartOption}
                    style={{ height: "100%", width: "100%" }}
                  />
                </CardContent>
              </Card>
            </div>

            {/* Bottom Row - 2 Charts + Activity Table */}
            <div className="grid grid-cols-3 gap-2 min-h-0 flex-1">
              {/* Cases by Approval Status */}
              <Card className="min-h-0 flex flex-col">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Cases By Approval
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
              <Card className="col-span-2 min-h-0 overflow-hidden flex flex-col">
                <CardHeader className="pb-1 flex-shrink-0">
                  <CardTitle className="text-sm font-semibold">
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-1 overflow-auto min-h-0 flex-1\">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b sticky top-0 bg-muted">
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
                      {RECENT_ACTIVITY.slice(0, 8).map((activity, index) => (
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
