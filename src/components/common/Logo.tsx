import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Logo({ size = "md", className }: LogoProps) {
  const sizes = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("flex items-center", sizes[size])}>
        <svg
          viewBox="0 0 120 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={cn("h-full w-auto")}
        >
          {/* Nama Logo Stylized */}
          <circle cx="20" cy="20" r="15" fill="hsl(var(--primary))" />
          <circle cx="25" cy="15" r="5" fill="hsl(var(--status-rejected))" />
          <path
            d="M10 30 Q20 20 30 30"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
            fill="none"
          />
          <text
            x="45"
            y="22"
            fill="hsl(var(--primary))"
            fontSize="14"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            نماء
          </text>
          <text
            x="45"
            y="35"
            fill="hsl(var(--primary))"
            fontSize="10"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            nama
          </text>
          <text
            x="45"
            y="45"
            fill="hsl(var(--status-rejected))"
            fontSize="6"
            fontWeight="400"
            fontFamily="Inter, sans-serif"
          >
            DHOFAR SERVICES
          </text>
        </svg>
      </div>
    </div>
  );
}
