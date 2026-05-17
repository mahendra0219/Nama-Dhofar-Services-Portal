import { useState } from "react";
import { Download, ExternalLink, FileText, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { Pagination } from "@/components/features/cases/Pagination";
import { MOCK_APPROVED_CASES, ITEMS_PER_PAGE } from "@/config";

export default function ApprovedCases() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sentToCCMB, setSentToCCMB] = useState("All");
  const [ccmbCompleted, setCCMBCompleted] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6; // Define items per page for pagination
  // Filter approved cases
  const filteredCases = MOCK_APPROVED_CASES.filter((item) => {
    if (searchValue) {
      const search = searchValue.toLowerCase();
      if (
        !item.caseId.toLowerCase().includes(search) &&
        !item.customerName.toLowerCase().includes(search)
      ) {
        return false;
      }
    }
    if (sentToCCMB !== "All" && (sentToCCMB === "Yes") !== item.sentToCCMB) {
      return false;
    }
    if (
      ccmbCompleted !== "All" &&
      (ccmbCompleted === "Yes") !== item.ccmbCompleted
    ) {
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

  const handleReset = () => {
    setSearchValue("");
    setDateFrom("");
    setDateTo("");
    setSentToCCMB("All");
    setCCMBCompleted("All");
    setCurrentPage(1);
  };

  return (
    <div className="space-y-4 lg:space-y-6 animate-fade-in h-full flex flex-col">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg lg:text-xl font-semibold text-primary">
            Approved Cases Dashboard
          </CardTitle>
          <p className="text-xs lg:text-sm text-muted-foreground">
            Total No. Of Cases: 129
          </p>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          <div className="bg-primary text-primary-foreground p-4">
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
                <Button
                  className="bg-white text-primary hover:bg-gray-100 text-sm font-medium"
                  onClick={() => setCurrentPage(1)}
                >
                  Apply
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="text-sm bg-white/20 border-white/50 text-primary-foreground hover:bg-white/30"
                >
                  Reset
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
        {/* </Card> */}

        {/* Table */}
        {/* <Card className="flex-1 flex flex-col overflow-hidden"> */}
        <CardContent className="flex-1 p-0 overflow-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th className="w-8"></th>
                <th>Case ID</th>
                <th>Customer Name</th>
                <th>Load</th>
                <th className="w-38">Completed In CC&B?</th>
                <th></th>
                <th>Date</th>
                <th className="w-38">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCases.map((item, index) => (
                <tr key={`${item.id}-${index}`} className="hover:bg-accent/50">
                  <td>
                    <span className="inline-block w-5 h-8 rounded-sm bg-blue-500" />
                  </td>
                  <td className="font-medium">{item.caseId}</td>
                  <td>{item.customerName}</td>
                  <td>{item.load}</td>
                  <td>
                    <div className="flex items-center">
                      <Button variant="outline" size="sm" className="text-xs">
                        Yes
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs bg-primary text-white"
                      >
                        No
                      </Button>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs gap-1"
                      >
                        <Send className="h-3 w-3" />
                        Send To UNE Eng
                      </Button>
                    </div>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-status-approved"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <FileText className="h-4 w-4" />
                      </Button>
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
