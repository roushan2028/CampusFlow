import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const navItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Resources", path: "/resources" },
    { name: "Bookings", path: "/bookings" },
    { name: "Notification", path: "/notification" },
    { name: "Settings", path: "/settings" },
  ];
  return (
    <aside className="w-64 min-h-[calc(100vh-4rem)] shrink-0 bg-slate-900 text-white p-5">
      <h2 className="text-lg font-semibold mb-8">Menu</h2>
      <nav className="space y-2">
        {navItems.map((item) => {
          <NavLink
            to={item.path}
            key={item.path}
            end={item.path === "/dashboard"}
            className={({ isActive }) =>
              `block rounded-lg px-3 py-2 transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {item.name}
          </NavLink>;
        })}
      </nav>
    </aside>
  );
}
