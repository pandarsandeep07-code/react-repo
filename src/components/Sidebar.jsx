import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">Book My Purohit</h2>

      <ul className="menu">
        <li>
          <NavLink to="/dashboard">Dashboard</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/users">Users</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/purohits">Purohits</NavLink>
        </li>
        <li>
          <NavLink to="/dashboard/bookings">Bookings</NavLink>
        </li>
         <li>
          <NavLink to="/dashboard/bookings-created">Bookings Created</NavLink>
        </li>
        <li className="logout">Logout</li>
      </ul>
    </aside>
  );
}
