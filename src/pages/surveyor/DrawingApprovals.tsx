import { useState } from "react";
import { FileText, Download, X, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { FilterChips } from "@/components/features/filters/FilterChips";
import { Pagination } from "@/components/features/cases/Pagination";
import {
  MOCK_DRAWING_APPROVALS,
  APPROVAL_FILTERS,
  ApprovalStatus,
  ITEMS_PER_PAGE,
} from "@/config";

export default function DrawingApprovals() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Cases");
  const [chipFilter, setChipFilter] = useState("All Cases");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCases = MOCK_DRAWING_APPROVALS.filter((item) => {
    if (chipFilter !== "All Cases" && item.approvalStatus !== chipFilter) {
      return false;
    }
    if (searchValue) {
      const search = searchValue.toLowerCase();
      if (
        !item.caseId.toLowerCase().includes(search) &&
        !item.customerName.toLowerCase().includes(search)
      ) {
        return false;
      }
    }
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCases.length / ITEMS_PER_PAGE);
  const paginatedCases = filteredCases.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const getStatusColor = (status: ApprovalStatus) => {
    switch (status) {
      case "Pending":
        return "bg-status-pending text-white";
      case "Approved":
        return "bg-status-approved text-white";
      case "Rejected":
        return "bg-status-rejected text-white";
      default:
        return "bg-muted";
    }
  };

  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setStatusFilter("All Cases");
    setChipFilter("All Cases");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg lg:text-xl font-semibold text-primary">
            Drawing Approvals
          </CardTitle>
          <p className="text-xs lg:text-sm text-muted-foreground">
            Total No. Of Cases: 129
          </p>
        </CardHeader>
        <CardContent className="space-y-0">
          <div className="bg-primary text-primary-foreground rounded-t-lg p-4">
            <FilterBar
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateFromChange={setDateFrom}
              onDateToChange={setDateTo}
              statusValue={statusFilter}
              statusOptions={APPROVAL_FILTERS}
              onStatusChange={setStatusFilter}
              onApply={() => setCurrentPage(1)}
              onReset={handleReset}
            />
          </div>
          <div className="p-4 bg-card border-b border-border">
            <FilterChips
              options={APPROVAL_FILTERS}
              selected={chipFilter}
              onChange={(value) => {
                setChipFilter(value);
                setCurrentPage(1);
              }}
            />
          </div>
        </CardContent>

        <CardContent className="flex-1 p-0 overflow-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-8"></th>
                <th>Case ID</th>
                <th>Customer Name</th>
                <th>Load</th>
                <th>Approval Status</th>
                <th className="w-48">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCases.map((item, index) => (
                <tr
                  key={`${item.id}-${index}`}
                  className="hover:bg-accent/50 cursor-pointer"
                >
                  <td>
                    <span
                      className={`inline-block w-2 h-6 rounded-sm ${
                        item.approvalStatus === "Pending"
                          ? "bg-status-pending"
                          : item.approvalStatus === "Approved"
                            ? "bg-status-approved"
                            : "bg-status-rejected"
                      }`}
                    />
                  </td>
                  <td className="font-medium">{item.caseId}</td>
                  <td>{item.customerName}</td>
                  <td>{item.load}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded text-xs font-medium ${getStatusColor(item.approvalStatus!)}`}
                    >
                      {item.approvalStatus}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      {item.approvalStatus === "Rejected" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs gap-1 text-status-rejected border-status-rejected"
                        >
                          <RefreshCw className="h-3 w-3" />
                          Reopen The Case
                        </Button>
                      )}
                      {item.approvalStatus === "Approved" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-status-approved"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <FileText className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        {/* Pagination */}
        <div className="flex-shrink-0 pt-4 pb-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages || 1}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>
    </div>
  );
}
