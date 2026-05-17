import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { FilterChips } from "@/components/features/filters/FilterChips";
import { Pagination } from "@/components/features/cases/Pagination";
import {
  MOCK_DRAWING_APPROVALS,
  APPROVAL_FILTERS,
  ITEMS_PER_PAGE,
} from "@/config";

const APPROVAL_BADGE_COLORS = {
  Pending: "bg-status-pending text-white",
  Approved: "bg-status-approved text-white",
  Rejected: "bg-status-rejected text-white",
};

export default function BOQApprovals() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [chipFilter, setChipFilter] = useState("All Cases");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6; // Define items per page for pagination
  // Filter approvals
  const filteredApprovals = MOCK_DRAWING_APPROVALS.filter((item) => {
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
  const totalPages = Math.ceil(filteredApprovals.length / ITEMS_PER_PAGE);
  const paginatedApprovals = filteredApprovals.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleApply = () => {
    setCurrentPage(1);
  };

  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setStatusFilter("All");
    setChipFilter("All Cases");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg lg:text-xl font-semibold text-primary">
            BOQ Approvals
          </CardTitle>
          <p className="text-xs lg:text-sm text-muted-foreground">
            Total No. Of Cases: 129
          </p>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          <div className="bg-primary text-primary-foreground p-4">
            <FilterBar
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateFromChange={setDateFrom}
              onDateToChange={setDateTo}
              statusValue={statusFilter}
              statusOptions={["All", "Pending", "Approved", "Rejected"]}
              onStatusChange={setStatusFilter}
              onApply={handleApply}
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
                <th>Case ID</th>
                <th>Customer Name</th>
                <th>Load</th>
                <th>Approval Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedApprovals.map((item, index) => (
                <tr key={`${item.id}-${index}`} className="hover:bg-accent/50">
                  <td className="font-medium">{item.caseId}</td>
                  <td>{item.customerName}</td>
                  <td>{item.load}</td>
                  <td>
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        APPROVAL_BADGE_COLORS[
                          item.approvalStatus as keyof typeof APPROVAL_BADGE_COLORS
                        ] || "bg-muted"
                      }`}
                    >
                      {item.approvalStatus}
                    </span>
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
