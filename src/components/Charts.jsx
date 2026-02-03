import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

const bookingsData = [
  { day: "Mon", value: 12 },
  { day: "Tue", value: 20 },
  { day: "Wed", value: 18 },
  { day: "Thu", value: 30 },
  { day: "Fri", value: 24 },
  { day: "Sat", value: 36 },
];

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 23000 },
  { month: "Mar", revenue: 18000 },
  { month: "Apr", revenue: 32000 },
  { month: "May", revenue: 45000 },
  { month: "Jun", revenue: 61000 },
];

export default function Charts() {
  return (
    <div className="charts">
      <div className="chart-card">
        <h3>Bookings Trend</h3>
        <LineChart width={400} height={250} data={bookingsData}>
          <CartesianGrid />
          <XAxis dataKey="day" />
          <YAxis />
          <Line dataKey="value" stroke="#f97316" />
        </LineChart>
      </div>

      <div className="chart-card">
        <h3>Revenue (Monthly)</h3>
        <BarChart width={400} height={250} data={revenueData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Bar dataKey="revenue" fill="#f97316" />
        </BarChart>
      </div>
    </div>
  );
}
