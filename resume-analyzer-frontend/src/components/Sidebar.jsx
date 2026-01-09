import React from "react";
import { Home, Upload, Briefcase, History } from "react-feather";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  const menuItems = [
    { label: "Dashboard", icon: <Home size={16} />, link: "/dashboard" },
    { label: "Upload Resume", icon: <Upload size={16} />, link: "#upload" },
    { label: "Jobs", icon: <Briefcase size={16} />, link: "#jobs" },
    { label: "Match History", icon: <History size={16} />, link: "/history" },
  ];

  return (
    <aside className="hidden lg:block w-64">
      <div className="sticky top-6 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-800">
        <h3 className="font-semibold mb-4 text-slate-700 dark:text-slate-100">MAIN MENU</h3>

        <ul className="space-y-2 text-sm">
          {menuItems.map((item, i) => (
            <li key={i}>
              <NavLink
                to={item.link}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer 
                  ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  }`
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}





/**import React from "react";

function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-5 hidden md:block">
      <h2 className="text-xl font-semibold mb-6">Menu</h2>
      <ul className="space-y-4">
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Dashboard</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Upload Resume</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">Trends</li>
        <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">News</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
*/