import React, { useState } from "react";
import {
  RiDashboardLine,
  RiMovie2Line,
  RiAddCircleLine,
  RiTicketLine,
  RiUser3Line,
  RiMovie2AiLine,
  RiLogoutBoxLine,
} from "react-icons/ri";
import { FaBars } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  
  const navigate=useNavigate()

  const logout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-black text-white relative ms-70 w-9xl  ">
      {/* ✅ Top Navbar */}
      <div className="flex justify-between items-center px-6 py-4 bg-neutral-950 border-b border-neutral-800 ">
        

        <h1 className="font-bold text-2xl ps-10 ">Dashboard Overview</h1>


      </div>

      {/* ✅ Invisible click area (NO blur, NO color) */}
     

      {/* ✅ Sidebar */}
      <div
        
        className="fixed top-0 left-0 h-full w-72 bg-neutral-900 p-8 z-50
        transform transition-transform duration-300 shadow-2xl"

      >
        {/* Logo */}
        <h2 className="text-xl font-bold text-purple-400 mb-10 flex items-center gap-2">
          <RiMovie2AiLine /> CinePass
        </h2>

        {/* Menu */}
        <ul className="space-y-4">
          <li className="flex items-center gap-3 bg-purple-600 p-2 rounded-lg cursor-pointer">
            <RiDashboardLine /> Dashboard
          </li>

          <li onClick={()=>navigate('/show')} className="flex items-center gap-3 hover:bg-neutral-800 p-2 rounded-lg cursor-pointer">
            <RiMovie2Line /> Movies
          </li>

          <li onClick={()=>navigate('/add')} className="flex items-center gap-3 hover:bg-neutral-800 p-2 rounded-lg cursor-pointer">
            <RiAddCircleLine /> Add Movie
          </li>

         
         

          {/* ✅ Logout */}
          <li
            onClick={logout}
            className="flex items-center gap-3 hover:bg-red-500/20 text-red-300 p-2 rounded-lg cursor-pointer mt-140"
          >
            <RiLogoutBoxLine /> Logout
          </li>
        </ul>
      </div>

      {/* ✅ Content */}
      <div className="p-8 ">
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-neutral-900 p-6 rounded-xl">
            <h3 className="text-gray-400">Total Bookings</h3>
            <p className="text-3xl font-bold mt-2">1000+</p>
          </div>

          <div className="bg-neutral-900 p-6 rounded-xl">
            <h3 className="text-gray-400">Active Movies</h3>
            <p className="text-3xl font-bold mt-2">7</p>
          </div>

          <div className="bg-neutral-900 p-6 rounded-xl">
            <h3 className="text-gray-400">Revenue</h3>
            <p className="text-3xl font-bold mt-2">₹10000</p>
          </div>
        </div>

        <div className="bg-neutral-900 rounded-xl p-10 text-center">
          <RiMovie2AiLine className="text-5xl text-purple-400 mx-auto mb-4" />

          <h2 className="text-xl font-semibold mb-2">No Movies Added Yet</h2>

          <p className="text-gray-400 mb-4">
            Start by adding your first movie to manage bookings and shows.
          </p>

          <button onClick={()=>navigate('/add')} className="bg-purple-600 px-5 py-2 rounded-lg hover:bg-purple-700 transition">
            + Add Movie
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
