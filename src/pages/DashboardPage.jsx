import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import "../Styles.css";

export default function DashboardPage() {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <div className="dashboard-main">
        <Outlet /> {/* THIS IS WHERE CONTENT CHANGES */}
      </div>
    </div>
  );
}
