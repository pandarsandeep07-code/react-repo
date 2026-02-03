import { Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import Dashboard from "./components/Dashboard";
import Users from "./pages/Users";
import Purohits from "./pages/Purohits";
import Bookings from "./pages/Bookings";
import BookingsCreated from "./pages/BookingsCreated";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route path="/dashboard" element={<DashboardPage />}>
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="purohits" element={<Purohits />} />
       <Route path="bookings" element={<Bookings />} /> 
       <Route path="bookings-created" element={<BookingsCreated />} />
      </Route>
    </Routes>
  );
}

export default App;
