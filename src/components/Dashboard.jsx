import StatCard from "./StatCard";
import Charts from "./Charts";

export default function Dashboard() {
  return (
    <>
      <h2 className="welcome">Welcome back, Admin Sandeep 👋</h2>
      <p className="subtitle">Overview of your BMP platform</p>

      <div className="stats-grid">
        <StatCard title="Total Users" value="5,320" />
        <StatCard title="Total Purohits" value="245" />
        <StatCard title="Today's Bookings" value="42" />
        <StatCard title="Total Revenue" value="₹12,40,500" />
      </div>

      <Charts />
    </>
  );
}
