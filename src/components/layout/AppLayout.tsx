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
      <div className="flex w-full h-[calc(100vh-10vh)] bg-[#E5E5E5]">
        <AppSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div
          className="flex flex-col min-h-0 overflow-hidden"
          style={{ height: "86vh", minHeight: "86vh", width: "91%" }}
        >
          <main className="flex-1 overflow-y-hidden pt-3 relative">
            <Outlet />
          </main>
        </div>
      </div>
    </>
  );
}
