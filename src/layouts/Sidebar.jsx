import { useState, useEffect } from "react";
import { Download, List, UsersRound, ChevronDown, Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Sidebar({ sidebarOpen }) {
  const location = useLocation();
  const { permissions } = useSelector((state) => state.permission);
  const hasPermission = (perm) => permissions.includes(perm);

  // Track open menus by name
  const [openMenu, setOpenMenu] = useState(null);

  // Helper to toggle one menu at a time
  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  // Auto-open menu if current route is under it
  useEffect(() => {
    if (location.pathname.startsWith("/employees")) setOpenMenu("employees");
    else if (location.pathname.startsWith("/master-data")) setOpenMenu("master-data");
    else if (location.pathname.startsWith("/roles")) setOpenMenu("roles");
  }, [location.pathname]);

  return (
    <aside
      className={`${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      } lg:translate-x-0 transition-transform lg:static fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white border-r border-gray-200 p-4 flex-shrink-0`}
    >
      <nav className="space-y-1">

        {/* Users */}
        {hasPermission("view-user") && (
          <Link
            to="/users"
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm no-underline whitespace-nowrap transition-colors ${
              location.pathname === "/users"
                ? "bg-purple-100 text-purple-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <UsersRound /> Users
          </Link>
        )}

        {/* Roles */}
        {hasPermission("view-role") && (
          <Link
            to="/roles"
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm no-underline whitespace-nowrap transition-colors ${
              location.pathname.startsWith("/roles")
                ? "bg-purple-100 text-purple-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <List /> Roles
          </Link>
        )}

        {/* Permissions */}
        {hasPermission("view-permission") && (
          <Link
            to="/permissions"
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm no-underline whitespace-nowrap transition-colors ${
              location.pathname.startsWith("/permissions")
                ? "bg-purple-100 text-purple-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <List /> Permissions
          </Link>
        )}

        {/* Master Data */}
        {hasPermission("view-master-data") && (
          <Link
            to="/master-data"
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm no-underline whitespace-nowrap transition-colors ${
              location.pathname.startsWith("/master-data")
                ? "bg-purple-100 text-purple-900 font-medium"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            <List /> Master Data
          </Link>
        )}

        {/* Employees (with submenu) */}
        {hasPermission("view-employee") && (
          <div className="relative">
            {/* Main Button */}
            <button
              onClick={() => toggleMenu("employees")}
              className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-sm whitespace-nowrap no-underline transition-colors ${
                location.pathname.startsWith("/employees")
                  ? "bg-purple-100 text-purple-900"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <span className="flex items-center gap-2">
                <UsersRound className="w-4 h-4" />
                Employees
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-300 ${
                  openMenu === "employees" ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Submenu */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                openMenu === "employees"
                  ? "max-h-40 opacity-100 mt-1"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="ml-4 bg-white rounded-xl">
                <Link
                  to="/employees/create"
                  className={`no-underline px-2 py-2 text-sm rounded-t-xl transition-colors flex ${
                    location.pathname === "/employees/create"
                      ? "bg-green-100 text-green-700 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <Plus className="w-4 h-4 mr-2" /> Create Employee
                </Link>
                <Link
                  to="/employees"
                  className={`no-underline px-2 py-2 text-sm rounded-b-xl flex transition-colors ${
                    location.pathname === "/employees"
                      ? "bg-green-100 text-green-700 font-medium"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <List className="w-4 h-4 mr-2" /> Employee List
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Other placeholder items */}
        {["Overview", "Attendance", "Payroll", "Leaves", "Settings"].map(
          (item) => (
            <a
              key={item}
              href="#"
              className="block px-3 py-2 rounded-xl text-sm hover:bg-gray-100"
            >
              {item}
            </a>
          )
        )}
      </nav>

      {/* Payroll card */}
      <div className="mt-6 p-3 rounded-2xl bg-amber-50 border border-amber-100">
        <div className="text-sm font-medium text-amber-900">
          Monthly Payroll
        </div>
        <div className="text-amber-700 text-xs mt-1">Due on Aug 28</div>
        <button className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-900 text-white px-3 py-2 text-sm hover:bg-amber-800">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>
    </aside>
  );
}
