import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/sidebar";

export default function AppLayout() {
  return (
    <div className="flex min-h-screen overflow-hidden">
      <Sidebar />

      <main className="min-w-0 flex-1 overflow-y-auto px-8 py-6">
        <Outlet />
      </main>
    </div>
  );
}
