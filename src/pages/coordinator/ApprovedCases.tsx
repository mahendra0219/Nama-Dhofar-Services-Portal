import { useState } from "react";
import { Download, ExternalLink, FileText, Send } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FilterBar } from "@/components/features/filters/FilterBar";
import { Pagination } from "@/components/features/cases/Pagination";
import { MOCK_APPROVED_CASES, ITEMS_PER_PAGE } from "@/config";
import exportIcon from "@/assets/Coordinator/Export.svg";
import EditIcon from "@/assets/Coordinator/Edit.svg";
import FileBlue from "@/assets/Coordinator/File-blue.svg";
import FileGreen from "@/assets/Coordinator/File-green.svg";
import FilePurple from "@/assets/Coordinator/File-purple.svg";

export default function ApprovedCases() {
  const [searchValue, setSearchValue] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [sentToCCMB, setSentToCCMB] = useState("All");
  const [ccmbCompleted, setCCMBCompleted] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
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
    <div className="animate-fade-in h-full flex flex-col rounded-t-lg">
      {/* Header */}
      <Card className="flex-shrink-0">
        <CardHeader className="pb-2">
          <CardTitle className="text-2xl font-semibold text-primary">
            Approved Cases Dashboard
          </CardTitle>
          <p className="text-base font-medium text-muted-foreground">
            Total No. Of Cases: 129
          </p>
        </CardHeader>
        <CardContent className="space-y-0 p-0">
          <div className="bg-primary text-primary-foreground p-4 overflow-hidden">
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

      {/* Table */}
      <Card className="pl-10 flex flex-col">
        <CardContent
          className="p-0 overflow-auto"
          style={{ height: "53.5vh", overflowY: "auto" }}
        >
          <table className="approved-data-table data-table">
            <thead className="bg-white text-primary-foreground sticky top-0 z-10">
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
                    <div className="inline-block w-5 h-8 rounded-sm bg-blue-500"></div>
                  </td>
                  <td className="font-medium">{item.caseId}</td>
                  <td>{item.customerName}</td>
                  <td>{item.load}</td>
                  <td>
                    <div className="flex items-center justify-center">
                      <Button
                        variant="outline"
                        className="text-xs h-8 w-16 rounded"
                      >
                        Yes
                      </Button>
                      <Button
                        variant="outline"
                        className="text-xs bg-primary text-white h-8 w-16 rounded relative -left-2"
                      >
                        No
                      </Button>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center justify-center gap-4">
                      <Button variant="ghost" size="icon" className="h-3 w-3">
                        <img src={EditIcon} alt="Edit" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-xs gap-1 h-6 w-35 bg-[#EAEAEA] text-[#999999] border-[#999999] hover:bg-[#EAEAEA] hover:text-[#999999]"
                      >
                        Send To UNE Eng
                      </Button>
                    </div>
                  </td>
                  <td>{item.date}</td>
                  <td>
                    <div className="flex items-center justify-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-status-approved"
                      >
                        <img src={FileBlue} alt="File" className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 text-status-approved"
                      >
                        <img src={FileGreen} alt="File" className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7">
                        <img src={FilePurple} alt="File" className="h-4 w-4" />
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
