import React from "react";
import { useNavigate } from "react-router-dom";
import {
  RiMovie2AiLine,
  RiLoginBoxLine,
  RiUserAddLine,
  RiStarSmileLine,
  RiTicket2Line,
  RiFilmLine
} from "react-icons/ri";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-950 to-black text-white overflow-hidden">

      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-4 bg-black/40 backdrop-blur-md border-b border-neutral-800">
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-2xl font-bold text-purple-500 cursor-pointer"
        >
          <RiMovie2AiLine className="text-3xl" />
          CinePass
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/login")}
            className="flex items-center gap-2 border border-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition"
          >
            <RiLoginBoxLine />
            Login
          </button>

          <button
            onClick={() => navigate("/reg")}
            className="flex items-center gap-2 bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            <RiUserAddLine />
            Sign Up
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28 relative">

        <div className="absolute w-[400px] h-[400px] bg-purple-700 blur-[120px] opacity-20 rounded-full"></div>

        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight z-10">
          Experience Movies Like Never Before <br />
          <span className="text-purple-500">Book Instantly 🎬</span>
        </h1>

        <p className="text-neutral-400 max-w-2xl text-lg mb-10 z-10">
          Discover trending movies, reserve seats and enjoy seamless cinema booking — all in one place.
        </p>

        <button
          onClick={() => navigate("/reg")}
          className="bg-purple-600 px-8 py-3 rounded-xl hover:bg-purple-700 transition z-10"
        >
          Get Started
        </button>
      </section>

      {/* MOVIE CATEGORIES */}
      <section className="px-10 pb-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          Explore Categories
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {["Action", "Comedy", "Thriller", "Romance"].map((cat, i) => (
            <div
              key={i}
              className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800 hover:border-purple-600 transition text-center"
            >
              <RiFilmLine className="text-4xl text-purple-500 mx-auto mb-3" />
              <h3 className="font-semibold">{cat}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-10 pb-20">
        <h2 className="text-3xl font-bold text-center mb-12">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 hover:border-purple-600">
            <RiFilmLine className="text-4xl text-purple-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Browse</h3>
            <p className="text-neutral-400">Explore latest & trending movies.</p>
          </div>

          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 hover:border-purple-600">
            <RiTicket2Line className="text-4xl text-purple-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Select</h3>
            <p className="text-neutral-400">Choose seats & showtime easily.</p>
          </div>

          <div className="bg-neutral-900 p-8 rounded-2xl border border-neutral-800 hover:border-purple-600">
            <RiStarSmileLine className="text-4xl text-purple-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Enjoy</h3>
            <p className="text-neutral-400">Experience seamless booking.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-10 pb-20 text-center">
        <h2 className="text-3xl font-bold mb-12">
          What Users Say
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400">
              "Super fast booking experience! Loved the smooth UI."
            </p>
            <h4 className="mt-3 text-purple-400">– Movie Lover</h4>
          </div>

          <div className="bg-neutral-900 p-6 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400">
              "No queue, no waiting. Booked tickets in seconds!"
            </p>
            <h4 className="mt-3 text-purple-400">– Cine Fan</h4>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center pb-20">
        <h2 className="text-3xl font-bold mb-4">
          Ready for your next movie night?
        </h2>

        <button
          onClick={() => navigate("/reg")}
          className="bg-purple-600 px-8 py-3 rounded-xl hover:bg-purple-700 transition"
        >
          Join CinePass Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-6 border-t border-neutral-800 text-neutral-500">
        © {new Date().getFullYear()} CinePass. All rights reserved.
      </footer>

    </div>
  );
};

export default Landing;