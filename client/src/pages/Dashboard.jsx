import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import { assets } from "../assets/assets";
import { useNavigate, NavLink } from "react-router-dom";

const Dashboard = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Navbar for Recruiters panel */}
      <div className="shadow py-4">
        <div className="px-4 flex justify-between items-center">
          <img
            onClick={(e) => navigate("/")}
            className="max-sm:w-32 cursor-pointer"
            src={assets.logo}
            alt=""
          />
          <div className="flex items-center gap-4">
            <p className="max-sm:hidden">Welcome, Mr.</p>
            <div className="relative">
              <img
                className="w-8 h-8 rounded-full cursor-pointer"
                src={assets.company_icon}
                alt=""
                onClick={() => setMenuOpen(!menuOpen)}
              />
              <div
                className={`absolute top-10 right-0 bg-white shadow rounded-md py-2 px-6 ${
                  menuOpen ? "block" : "hidden"
                }`}
              >
                <ul className="list-none m-0 p-2 bg-white rounded-md  text-sm">
                  <li
                    className="py-1 px-2 cursor-pointer pr-10"
                    onClick={() => {
                      // Handle logout logic here
                      setMenuOpen(false);
                    }}
                  >
                    Logout
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start">
        {/* Left Sidebar with option add New Job, Manage Jobs, View Applications */}
        <div className="inline-block min-h-screen border-r bg-white shadow p-4">
          <ul className="flex flex-col gap-4 items-start pt-5 text-gray-500">
            <NavLink
              className={({ isActive }) =>
                "flex items-center p-2 sm:px-6 gap-2 w-full hover:bg-gray-100 " +
                (isActive
                  ? " bg-gray-100  text-blue-500 border-r-4 border-blue-500"
                  : "text-gray-500")
              }
              to="/dashboard/add-job"
            >
              <img className="min-w-4" src={assets.add_icon} alt="" />
              <p className="max-sm:hidden">Add New Job</p>
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                "flex items-center p-2 sm:px-6 gap-2 w-full hover:bg-gray-100 " +
                (isActive
                  ? " bg-gray-100 text-blue-500 border-r-4 border-blue-500"
                  : "text-gray-500")
              }
              to="/dashboard/manage-jobs"
            >
              <img className="min-w-4" src={assets.home_icon} alt="" />
              <p className="max-sm:hidden">Manage Jobs</p>
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                "flex items-center p-2 sm:px-6 gap-2 w-full hover:bg-gray-100 " +
                (isActive
                  ? " bg-gray-100 text-blue-500 border-r-4 border-blue-500"
                  : "text-gray-500")
              }
              to="/dashboard/view-applications"
            >
              <img className="min-w-4" src={assets.person_tick_icon} alt="" />
              <p className="max-sm:hidden">Applications</p>
            </NavLink>
          </ul>
        </div>

        <div>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
