import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { FilterChips } from "@/components/features/filters/FilterChips";
import { StatusBadge } from "@/components/common/StatusBadge";
import { Pagination } from "@/components/features/cases/Pagination";
import {
  MOCK_COORDINATOR_CASES,
  ZONES,
  TYPE_FILTERS,
  Case,
  ITEMS_PER_PAGE,
} from "@/config";
import FileTextIcon from "@/assets/Coordinator/File.svg";
import Remainder from "@/assets/Coordinator/Remainder.svg";
import ArrowRight from "@/assets/Coordinator/ArrowRight.svg";

const COORDINATOR_STATUS_FILTERS = ["All Cases", "Assigned", "New Case"];

export default function CoordinatorDashboard() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Cases");
  const [typeFilter, setTypeFilter] = useState("All");
  const [zoneFilter, setZoneFilter] = useState("All");
  const [chipFilter, setChipFilter] = useState("All Cases");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCases = MOCK_COORDINATOR_CASES.filter((caseItem) => {
    if (chipFilter !== "All Cases" && caseItem.status !== chipFilter) {
      return false;
    }
    if (searchValue) {
      const search = searchValue.toLowerCase();
      if (
        !caseItem.caseId.toLowerCase().includes(search) &&
        !caseItem.customerName.toLowerCase().includes(search)
      ) {
        return false;
      }
    }
    if (typeFilter !== "All" && caseItem.type !== typeFilter) {
      return false;
    }
    if (zoneFilter !== "All" && caseItem.zone !== zoneFilter) {
      return false;
    }
    return true;
  });

  // Pagination
  const totalPages = Math.ceil(filteredCases.length / ITEMS_PER_PAGE);
  const paginatedCases = filteredCases.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  const handleCaseClick = (caseItem: Case) => {
    if (caseItem.status === "New Case") {
      navigate(`/coordinator/case/${caseItem.caseId}`);
    }
  };

  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setStatusFilter("All Cases");
    setTypeFilter("All");
    setZoneFilter("All");
    setChipFilter("All Cases");
    setCurrentPage(1);
  };

  return (
    <div className="animate-fade-in h-full flex flex-col rounded-t-lg">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-semibold text-primary">
            Cases Dashboard
          </CardTitle>
          <p className="text-base font-medium text-muted-foreground">
            Total No. Of Cases: 129
          </p>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          <div className="bg-primary text-primary-foreground p-4 overflow-hidden">
            <FilterBar
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              dateFrom={dateFrom}
              dateTo={dateTo}
              onDateFromChange={setDateFrom}
              onDateToChange={setDateTo}
              statusValue={statusFilter}
              statusOptions={COORDINATOR_STATUS_FILTERS}
              onStatusChange={setStatusFilter}
              typeValue={typeFilter}
              typeOptions={TYPE_FILTERS}
              onTypeChange={setTypeFilter}
              zoneValue={zoneFilter}
              zoneOptions={ZONES}
              onZoneChange={setZoneFilter}
              onApply={() => setCurrentPage(1)}
              onReset={handleReset}
            />
          </div>
          <div className="px-10 py-4 bg-card">
            <FilterChips
              options={COORDINATOR_STATUS_FILTERS}
              selected={chipFilter}
              onChange={(value) => {
                setChipFilter(value);
                setCurrentPage(1);
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="pl-10 flex flex-col">
        <CardContent
          className="p-0 overflow-auto"
          style={{ height: "45vh", overflowY: "auto" }}
        >
          <table className="cases-data-table data-table">
            <thead className="bg-white text-primary-foreground sticky top-0 z-10">
              <tr>
                <th className="w-8"></th>
                <th>Case ID</th>
                <th>Customer Name</th>
                <th>Load</th>
                <th>Status</th>
                <th>Date</th>
                <th>Zone</th>
                <th>Team</th>
                <th>Krooki</th>
                <th className="w-24">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCases.map((caseItem, index) => (
                <tr
                  key={`${caseItem.id}-${index}`}
                  className="cursor-pointer hover:bg-accent/50"
                  onClick={() => handleCaseClick(caseItem)}
                >
                  <td>
                    <StatusBadge status={caseItem.status} />
                  </td>
                  <td className="font-medium">{caseItem.caseId}</td>
                  <td>{caseItem.customerName}</td>
                  <td>{caseItem.load}</td>
                  <td>{caseItem.status}</td>
                  <td>{caseItem.date}</td>
                  <td>{caseItem.zone || "—"}</td>
                  <td>{caseItem.team || "—"}</td>
                  <td className="font-mono text-xs">{caseItem.krooki}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <img
                          src={FileTextIcon}
                          alt="File"
                          className="h-4 w-4"
                        />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <img src={Remainder} alt="Image" className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      {caseItem.status === "New Case" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <img
                            src={ArrowRight}
                            alt="Arrow Right"
                            className="h-4 w-4"
                          />
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
        {/* Pagination */}
        <div className="flex-shrink-0 pt-3 pb-3">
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
