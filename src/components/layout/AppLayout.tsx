import { useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { useAuth } from "@/context/AuthContext";

export function AppLayout() {
  const { isAuthenticated } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <AppHeader onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex w-full h-[calc(100vh-64px)] bg-[#E5E5E5]">
        <AppSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <main className="flex-1 overflow-y-auto pr-5 pt-2 relative">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
