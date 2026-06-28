import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FilterChipsProps {
  options: string[];
  selected: string;
  onChange: (value: string) => void;
  className?: string;
}

export function FilterChips({
  options,
  selected,
  onChange,
  className,
}: FilterChipsProps) {
  // Color mapping for each filter option
  const getColorClass = (option: string, isSelected: boolean) => {
    if (isSelected) {
      return "bg-primary text-white text-white";
    }

    // Selected state colors based on design
    switch (option) {
      case "New Case":
        return "bg-white text-[#00BF46] border-[#00BF46] hover:bg-[#00BF46] hover:text-white";
      case "Submitted":
        return "bg-blue-100 text-blue-900 border-blue-400 hover:bg-blue-200";
      case "Assigned":
        return "bg-white text-[#0022FF] border-[#0022FF] hover:bg-[#0022FF] hover:text-white";
      case "Unsupported Case":
        return "bg-green-100 text-green-900 border-green-400 hover:bg-green-200";
      case "New Case CRD":
        return "bg-green-100 text-green-900 border-green-400 hover:bg-green-200";
      case "Canceled":
        return "bg-red-100 text-red-900 border-red-400 hover:bg-red-200";
      case "All Cases":
        return "bg-white text-[#9A5CA1] border-[#9A5CA1] hover:bg-[#9A5CA1] hover:text-white";
      default:
        return "bg-white text-primary border-white hover:bg-gray-50";
    }
  };

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {options.map((option) => {
        const isSelected = selected === option;

        return (
          <Button
            key={option}
            variant={isSelected ? "default" : "outline"}
            // size="lg"
            onClick={() => onChange(option)}
            className={cn(
              "rounded-lg transition-all border font-medium text-base",
              getColorClass(option, isSelected),
            )}
            style={{ width: "100px", height: "30px" }}
          >
            {option}
          </Button>
        );
      })}
    </div>
  );
}
