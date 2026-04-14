import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { GlobalTopNav } from "./GlobalTopNav";

export function AppShell() {
  return (
    <div style={{ display: "flex", minHeight: "100vh", width: "100%", alignItems: "stretch" }}>
      <Sidebar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, background: "#faf9f6" }}>
        <GlobalTopNav />
        <main style={{ flex: 1, padding: "20px 24px 32px", overflow: "auto" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
