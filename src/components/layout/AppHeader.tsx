import { Menu, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { APP_CONFIG } from "@/config";
import Logo from "../../assets/logo.png";
import Notification from "../../assets/Coordinator/Notification.svg";
import "./AppHeader.css";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

interface AppHeaderProps {
  onMenuClick: () => void;
}

export function AppHeader({ onMenuClick }: AppHeaderProps) {
  const { user, logout, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const handleSwitchRole = (
    targetRole: "surveyor" | "coordinator" | "une_engineer",
  ) => {
    switchRole(targetRole);
    const routes: Record<string, string> = {
      coordinator: "/coordinator/dashboard",
      une_engineer: "/une/dashboard",
      surveyor: "/dashboard",
    };
    navigate(routes[targetRole]);
  };

  return (
    <header
      className="bg-[#E5E5E5] flex items-center justify-between border-border px-6"
      style={{ paddingLeft: "3rem", height: "10vh" }}
    >
      {/* Left side - Logo and Menu */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <img src={Logo} alt="Logo" className="h-10 w-auto" />
      </div>
      {/* Center - Title */}
      <div className="flex-1 flex items-center justify-center">
        <h1 className="text-2xl font-semibold text-foreground">
          {APP_CONFIG.name}
        </h1>
      </div>
      {/* Right side */}
      <div className="flex items-center gap-4">
        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="flex items-center gap-2 py-6"
              >
                <User style={{ width: "28px", height: "28px" }} />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                  }}
                >
                  <div className="hidden sm:inline text-base">{user.team}</div>
                  <div className="text-xs text-muted-foreground capitalize">
                    {/* ({user.role}) */}
                    Zone 2
                  </div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            {/* <DropdownMenuContent align="end" className="w-56 bg-popover z-50">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.team}</p>
              </div>
              <DropdownMenuSeparator />
              {user.role !== "surveyor" && (
                <DropdownMenuItem onClick={() => handleSwitchRole("surveyor")}>
                  <User className="mr-2 h-4 w-4" />
                  Switch to Surveyor
                </DropdownMenuItem>
              )}
              {user.role !== "coordinator" && (
                <DropdownMenuItem
                  onClick={() => handleSwitchRole("coordinator")}
                >
                  <User className="mr-2 h-4 w-4" />
                  Switch to Coordinator
                </DropdownMenuItem>
              )}
              {user.role !== "une_engineer" && (
                <DropdownMenuItem
                  onClick={() => handleSwitchRole("une_engineer")}
                >
                  <User className="mr-2 h-4 w-4" />
                  Switch to UNE Engineer
                </DropdownMenuItem>
              )}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={handleLogout}
                className="text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent> */}
          </DropdownMenu>
        )}
      </div>
      <div className="flex items-center gap-4 notification-div">
        <img src={Notification} alt="Notification" />
      </div>
    </header>
  );
}
