import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "@/components/DashboardSidebar";
import DashboardHome from "@/components/DashboardHome";

const Dashboard = () => {
  const location = useLocation();
  const isHome = location.pathname === "/dashboard";

  return (
    <div className="flex min-h-screen w-full">
      <DashboardSidebar />
      <main className="flex-1 gradient-bg p-6 lg:p-8 overflow-y-auto">
        {isHome ? <DashboardHome /> : <Outlet />}
      </main>
    </div>
  );
};

export default Dashboard;
