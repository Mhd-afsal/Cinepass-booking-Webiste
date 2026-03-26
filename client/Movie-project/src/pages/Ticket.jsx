import React from "react";
import { useNavigate } from "react-router-dom";
import {
  RiMovie2AiLine,
  RiLoginBoxLine,
  RiUserAddLine,
  RiTicket2Line,
  RiStarSmileLine,
  RiFilmLine
} from "react-icons/ri";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-16 py-6 bg-black/40 backdrop-blur-md border-b border-gray-800">
        <div className="flex items-center gap-2 text-3xl font-bold text-purple-500">
          <RiMovie2AiLine />
          CinePass
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2 border border-purple-500 rounded-lg hover:bg-purple-600 transition"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/reg")}
            className="px-6 py-2 bg-purple-600 rounded-lg hover:bg-purple-700 transition"
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="px-16 py-28 text-center relative">

        {/* Glow Effect */}
        <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[150px] opacity-20 rounded-full left-1/2 -translate-x-1/2 top-10"></div>

        <h1 className="text-6xl font-extrabold leading-tight mb-6">
          Book Movie Tickets <br />
          <span className="text-purple-500">Fast & Easy 🎬</span>
        </h1>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-10">
          Select your seats, choose your showtime, and enjoy a seamless movie booking experience.
        </p>

        <button
          onClick={() => navigate("/reg")}
          className="bg-purple-600 px-10 py-4 rounded-xl text-lg hover:bg-purple-700 transition"
        >
          Get Started
        </button>
      </section>

      {/* FEATURES */}
      <section className="px-16 py-20">
        <h2 className="text-3xl font-bold text-center mb-14">
          Why Choose CinePass?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          <div className="bg-[#0f172a] p-10 rounded-2xl border border-gray-800 hover:border-purple-500 transition">
            <RiFilmLine className="text-5xl text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Browse Movies</h3>
            <p className="text-gray-400">
              Discover trending and latest movies easily.
            </p>
          </div>

          <div className="bg-[#0f172a] p-10 rounded-2xl border border-gray-800 hover:border-purple-500 transition">
            <RiTicket2Line className="text-5xl text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Select Seats</h3>
            <p className="text-gray-400">
              Choose your preferred seats with live availability.
            </p>
          </div>

          <div className="bg-[#0f172a] p-10 rounded-2xl border border-gray-800 hover:border-purple-500 transition">
            <RiStarSmileLine className="text-5xl text-purple-500 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Enjoy Experience</h3>
            <p className="text-gray-400">
              Fast booking and smooth user experience.
            </p>
          </div>

        </div>
      </section>

      {/* STEPS */}
      <section className="px-16 py-20 bg-[#020617]">
        <h2 className="text-3xl font-bold text-center mb-14">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div className="p-8 rounded-2xl border border-gray-800">
            <h3 className="text-4xl font-bold text-purple-500 mb-3">1</h3>
            <p className="text-gray-400">Select your movie</p>
          </div>

          <div className="p-8 rounded-2xl border border-gray-800">
            <h3 className="text-4xl font-bold text-purple-500 mb-3">2</h3>
            <p className="text-gray-400">Pick your seats</p>
          </div>

          <div className="p-8 rounded-2xl border border-gray-800">
            <h3 className="text-4xl font-bold text-purple-500 mb-3">3</h3>
            <p className="text-gray-400">Make payment & enjoy</p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Book Your Movie?
        </h2>

        <button
          onClick={() => navigate("/reg")}
          className="bg-purple-600 px-10 py-4 rounded-xl text-lg hover:bg-purple-700 transition"
        >
          Book Now 🎟️
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-gray-800 text-gray-500">
        © {new Date().getFullYear()} CinePass. All rights reserved.
      </footer>

    </div>
  );
};

export default Landing;