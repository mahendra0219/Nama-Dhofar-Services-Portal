import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileCheck,
  BarChart3,
  CheckCircle,
  ChevronLeft,
  LogOut,
} from "lucide-react";
import logOut from "../../assets/log-out.svg";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAuth } from "@/context/AuthContext";
import {
  SURVEYOR_NAV_ITEMS,
  COORDINATOR_NAV_ITEMS,
  UNE_ENGINEER_NAV_ITEMS,
} from "@/config";

interface AppSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  FileCheck,
  BarChart3,
  CheckCircle,
};

export function AppSidebar({ isOpen, onClose }: AppSidebarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems =
    user?.role === "coordinator"
      ? COORDINATOR_NAV_ITEMS
      : user?.role === "une_engineer"
        ? UNE_ENGINEER_NAV_ITEMS
        : SURVEYOR_NAV_ITEMS;

  const handleNavigate = (path: string) => {
    navigate(path);
    onClose();
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <TooltipProvider>
      <>
        {/* Overlay for mobile */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}

        {/* Sidebar - Always Icon Only */}
        <aside
          className={cn(
            "fixed top-16 left-0 z-50 h-[calc(100vh-64px)] bg-sidebar transition-all duration-300 flex flex-col items-center w-16",
            "lg:relative lg:top-0 lg:translate-x-0",
            isOpen ? "translate-x-0" : "-translate-x-full",
          )}
          style={{
            marginLeft: "3rem",
            height: "88vh",
            borderRadius: "0.5rem",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.3)",
          }}
        >
          {/* Navigation */}
          <nav
            className="flex-1 w-full overflow-y-auto custom-scrollbar flex flex-col items-center"
            style={{ paddingTop: "1.5rem" }}
          >
            <>
              {navItems.map((item) => {
                // const Icon = iconMap[item.icon];
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <ul
                    className="w-full space-y-1 px-0 flex flex-col items-center justify-center"
                    style={{
                      borderLeft: isActive ? "4px solid #9A5CA1" : "none",
                    }}
                    key={item.path}
                  >
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <button
                          onClick={() => handleNavigate(item.path)}
                          className={cn(
                            "w-11 h-11 flex items-center justify-center rounded-lg transition-colors",
                          )}
                        >
                          {/* <Icon className="h-5 w-5 flex-shrink-0" /> */}
                          <img
                            src={isActive ? item.iconActive : item.icon}
                            alt={item.label}
                            style={{
                              width: "20px",
                              height: "20px",
                            }}
                          />
                        </button>
                      </TooltipTrigger>
                      <TooltipContent
                        side="right"
                        color="#9A5CA1"
                        style={{ color: "#9A5CA1" }}
                      >
                        {item.label}
                      </TooltipContent>
                    </Tooltip>
                  </ul>
                );
              })}
            </>
          </nav>

          {/* Footer with logout and close buttons */}
          <div className="w-full px-1 py-2 border-sidebar-border flex flex-col gap-2 items-center">
            {/* Logout Button */}
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={handleLogout}
                  className="w-11 h-11 flex items-center justify-center rounded-lg text-sidebar-foreground hover:bg-destructive/20 hover:text-destructive transition-colors"
                >
                  <img src={logOut} alt="Logout" className="h-5 w-5" />
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">Logout</TooltipContent>
            </Tooltip>

            {/* Close Button for Mobile */}
            <button
              onClick={onClose}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors lg:hidden"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          </div>
        </aside>
      </>
    </TooltipProvider>
  );
}
