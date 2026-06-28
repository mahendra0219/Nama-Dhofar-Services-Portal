import { useState } from "react";
import { Copy } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { Pagination } from "@/components/features/cases/Pagination";
import { MOCK_CANCELED_CASES, ITEMS_PER_PAGE } from "@/config";
import exportIcon from "@/assets/Coordinator/Export.svg";

export default function CanceledCases() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter canceled cases
  const filteredCases = MOCK_CANCELED_CASES.filter((item) => {
    if (searchValue) {
      const search = searchValue.toLowerCase();
      if (
        !item.caseId.toLowerCase().includes(search) &&
        !item.reason?.toLowerCase().includes(search) &&
        !item.cancelledBy?.toLowerCase().includes(search)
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

  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setCurrentPage(1);
  };

  return (
    <div className="animate-fade-in h-full flex flex-col rounded-t-lg">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-semibold text-primary">
            Canceled Cases Dashboard
          </CardTitle>
          <p className="text-base font-medium text-muted-foreground">
            Total No. Of Cases: {filteredCases.length}
          </p>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          <div className="bg-primary text-primary-foreground p-4 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
                {/* Search */}
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="w-lg px-4 py-2 border rounded-lg bg-white text-sm text-foreground"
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
              </div>
              {/* Apply and Reset buttons */}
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
                  className="text-sm text-[#A5A5A5] border-white/50 bg-[#E5E5E5]"
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="pl-10 flex flex-col flex-1">
        <CardContent
          className="p-0 overflow-auto"
          style={{ height: "53.5vh", overflowY: "auto" }}
        >
          <table className="cancelled-data-table data-table">
            <thead className="bg-white text-primary-foreground sticky top-0 z-10">
              <tr>
                <th className="w-8"></th>
                <th>Case ID</th>
                <th>Reason</th>
                <th>Cancelled By</th>
                <th>Department</th>
                <th className="w-32">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCases.map((caseItem, index) => (
                <tr
                  key={`${caseItem.id}-${index}`}
                  className="hover:bg-accent/50"
                >
                  <td>
                    <div className="w-6 h-12 rounded-sm bg-[#939393]"></div>
                  </td>
                  <td className="font-medium">{caseItem.caseId}</td>
                  <td className="max-w-sm text-sm">{caseItem.reason}</td>
                  <td>{caseItem.cancelledBy}</td>
                  <td>{caseItem.department}</td>
                  <td>
                    <Button
                      className="bg-primary text-white hover:bg-primary/90 text-xs h-8 px-3 rounded"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Send It To The C&B
                    </Button>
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
