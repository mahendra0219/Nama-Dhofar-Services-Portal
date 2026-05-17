import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  // Calculate visible page numbers - show current page and adjacent pages
  const maxVisible = 5;
  const pages: number[] = [];
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  // Adjust start if end is at the limit
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  // Show first page and ellipsis if needed
  const showFirstEllipsis = startPage > 1;
  // Show last page and ellipsis if needed
  const showLastEllipsis = endPage < totalPages;

  return (
    <div className={cn("flex items-center justify-center gap-1", className)}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="h-8 w-8"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {showFirstEllipsis && (
        <>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onPageChange(1)}
            className="h-8 w-8"
          >
            1
          </Button>
          <span className="text-muted-foreground">...</span>
        </>
      )}

      {pages.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "ghost"}
          size="icon"
          onClick={() => onPageChange(page)}
          className={cn(
            "h-8 w-8",
            currentPage === page && "bg-primary text-primary-foreground"
          )}
        >
          {page}
        </Button>
      ))}

      {showLastEllipsis && (
        <>
          <span className="text-muted-foreground">...</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onPageChange(totalPages)}
            className="h-8 w-8"
          >
            {totalPages}
          </Button>
        </>
      )}

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="h-8 w-8"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
