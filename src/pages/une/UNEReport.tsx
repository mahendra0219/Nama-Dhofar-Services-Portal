import { useState } from "react";
import ReactECharts from "echarts-for-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { STATUS_FILTERS, REPORT_STATS, RECENT_ACTIVITY } from "@/config";
import {
  FileSpreadsheet,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function UNEReport() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Chart options for Cases by Status (donut chart)
  const statusChartOption = {
    tooltip: { trigger: "item" },
    legend: {
      orient: "vertical",
      left: "center",
      bottom: "5%",
    },
    series: [
      {
        type: "pie",
        radius: ["35%", "60%"],
        center: ["50%", "45%"],
        avoidLabelOverlap: false,
        label: {
          show: true,
          position: "center",
          formatter: () => "129",
          fontSize: 20,
          fontWeight: "bold",
        },
        emphasis: {
          label: { show: true, fontSize: 16, fontWeight: "bold" },
        },
        data: [
          {
            value: 56,
            name: "New Case",
            itemStyle: { color: "hsl(187, 75%, 55%)" },
          },
          {
            value: 8,
            name: "Canceled",
            itemStyle: { color: "hsl(0, 85%, 50%)" },
          },
          {
            value: 13,
            name: "Unsupported",
            itemStyle: { color: "hsl(85, 60%, 45%)" },
          },
          {
            value: 18,
            name: "Submitted",
            itemStyle: { color: "hsl(210, 80%, 55%)" },
          },
        ],
      },
    ],
  };

  // Chart options for Cases by Months (bar chart)
  const monthsChartOption = {
    xAxis: {
      type: "category",
      data: REPORT_STATS.casesByMonth.map((m) => m.month),
      axisLabel: { color: "hsl(270, 10%, 45%)" },
    },
    yAxis: {
      type: "value",
      axisLabel: { color: "hsl(270, 10%, 45%)" },
    },
    series: [
      {
        data: REPORT_STATS.casesByMonth.map((m) => m.count),
        type: "bar",
        itemStyle: { color: "hsl(300, 35%, 45%)" },
        barWidth: "60%",
      },
    ],
    grid: {
      left: "12%",
      right: "8%",
      bottom: "15%",
      top: "10%",
      containLabel: true,
    },
    tooltip: { trigger: "axis" },
  };

  // Chart options for Cases by Load (donut chart)
  const loadChartOption = {
    tooltip: { trigger: "item" },
    legend: {
      orient: "vertical",
      left: "center",
      bottom: "5%",
    },
    series: [
      {
        type: "pie",
        radius: ["35%", "60%"],
        center: ["50%", "45%"],
        data: [
          {
            value: 45,
            name: "Less Than 1 MW",
            itemStyle: { color: "hsl(210, 80%, 55%)" },
          },
          {
            value: 52,
            name: "1 - 2.5 MW",
            itemStyle: { color: "hsl(45, 95%, 55%)" },
          },
          {
            value: 32,
            name: "More Than 2.5 MW",
            itemStyle: { color: "hsl(142, 70%, 45%)" },
          },
        ],
      },
    ],
  };

  // Chart options for Cases by Approval Status (donut chart)
  const approvalChartOption = {
    tooltip: { trigger: "item" },
    legend: {
      orient: "vertical",
      left: "center",
      bottom: "5%",
    },
    series: [
      {
        type: "pie",
        radius: ["35%", "60%"],
        center: ["50%", "45%"],
        data: [
          {
            value: 56,
            name: "Pending",
            itemStyle: { color: "hsl(45, 95%, 55%)" },
          },
          {
            value: 45,
            name: "Approved",
            itemStyle: { color: "hsl(142, 70%, 45%)" },
          },
          {
            value: 28,
            name: "Rejected",
            itemStyle: { color: "hsl(0, 75%, 55%)" },
          },
        ],
      },
    ],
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
                Cases Report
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
                onApply={() => {}}
                onReset={() => {
                  setSearchValue("");
                  setDateFrom("");
                  setDateTo("");
                  setStatusFilter("All");
                }}
              />
            </div>
          </CardContent>
        </Card>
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
                <CardContent className="p-2 flex-1 overflow-hidden min-h-0">
                  <ReactECharts
                    option={monthsChartOption}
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
                <CardContent className="p-2 flex-1 overflow-hidden min-h-0">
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
                    Cases By Approval Status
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
