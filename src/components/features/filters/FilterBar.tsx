import { Search, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import exportIcon from "@/assets/Coordinator/Export.svg";

interface FilterBarProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  dateFrom: string;
  dateTo: string;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  statusValue: string;
  statusOptions: string[];
  onStatusChange: (value: string) => void;
  typeValue?: string;
  typeOptions?: string[];
  onTypeChange?: (value: string) => void;
  zoneValue?: string;
  zoneOptions?: string[];
  onZoneChange?: (value: string) => void;
  onApply: () => void;
  onReset: () => void;
}

export function FilterBar({
  searchValue,
  onSearchChange,
  dateFrom,
  dateTo,
  onDateFromChange,
  onDateToChange,
  statusValue,
  statusOptions,
  onStatusChange,
  typeValue,
  typeOptions,
  onTypeChange,
  zoneValue,
  zoneOptions,
  onZoneChange,
  onApply,
  onReset,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] text-base ">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60" />
          <Input
            type="text"
            placeholder="Search"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 bg-white text-base  text-foreground"
          />
        </div>

        {/* Date From */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <span className="text-base  sm:text-sm font-semibold text-primary-foreground px-3 py-2 rounded-md whitespace-nowrap">
            Date From
          </span>
          <div className="relative">
            {/* <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60 pointer-events-none" /> */}
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => onDateFromChange(e.target.value)}
              className="bg-white w-full sm:w-36 text-base  text-foreground"
            />
          </div>
        </div>

        {/* Date To */}
        <div className="flex flex-col sm:flex-row sm:items-center">
          <span className="text-base  sm:text-sm font-semibold text-primary-foreground px-3 py-2 rounded-md whitespace-nowrap">
            To
          </span>
          <div className="relative">
            {/* <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/60 pointer-events-none" /> */}
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => onDateToChange(e.target.value)}
              className="bg-white w-full sm:w-36 text-base  text-foreground"
            />
          </div>
        </div>

        {/* Status */}
        <Select value={statusValue} onValueChange={onStatusChange}>
          <SelectTrigger className="w-full sm:w-32 bg-white text-sm  text-foreground">
            <SelectValue placeholder="Status-All" />
          </SelectTrigger>
          <SelectContent className="bg-popover z-50">
            {statusOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option === "All Cases" ? "Status-All" : option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Type */}
        {typeOptions && onTypeChange && (
          <Select value={typeValue} onValueChange={onTypeChange}>
            <SelectTrigger className="w-full sm:w-32 bg-white text-sm  text-foreground">
              <SelectValue placeholder="Type-All" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {typeOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option === "All" ? "Type-All" : option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {zoneOptions && onZoneChange && (
          <Select value={zoneValue} onValueChange={onZoneChange}>
            <SelectTrigger className="w-full sm:w-32 bg-white text-sm  text-foreground">
              <SelectValue placeholder="Zone-All" />
            </SelectTrigger>
            <SelectContent className="bg-popover z-50">
              {zoneOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option === "All" ? "Zone-All" : option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 ml-10">
          <Button
            onClick={onApply}
            className="bg-white text-primary hover:bg-gray-100 text-sm  font-medium"
          >
            <img src={exportIcon} alt="Export" className="w-4 h-4" />
          </Button>
          <Button
            onClick={onApply}
            className="bg-white text-primary hover:bg-gray-100 text-sm  font-medium"
          >
            Apply
          </Button>
          <Button
            variant="ghost"
            onClick={onReset}
            className="text-sm  text-[#A5A5A5] border-white/50 bg-[#E5E5E5]"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}
