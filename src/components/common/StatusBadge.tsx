import { cn } from "@/lib/utils";
import { CaseStatus, STATUS_COLORS } from "@/config";

interface StatusBadgeProps {
  status: CaseStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const colorClass = STATUS_COLORS[status] || "bg-muted";
  
  return (
    <span
      className={cn(
        "inline-block w-2 h-8 rounded-sm flex-shrink-0",
        colorClass,
        className
      )}
      title={status}
    />
  );
}

interface StatusPillProps {
  status: CaseStatus;
  className?: string;
}

export function StatusPill({ status, className }: StatusPillProps) {
  const colors: Record<CaseStatus, string> = {
    "New Case": "bg-status-new text-white",
    "Submitted (Approved)": "bg-status-approved text-white",
    "Submitted (Pending)": "bg-status-pending text-white",
    "Submitted (Rejected)": "bg-status-rejected text-white",
    "Unsupported Case": "bg-status-unsupported text-white",
    "Canceled": "bg-status-canceled text-white",
    "Assigned": "bg-status-assigned text-white",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        colors[status],
        className
      )}
    >
      {status}
    </span>
  );
}
