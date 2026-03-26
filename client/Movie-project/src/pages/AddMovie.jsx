import React, { useState } from "react";
import {
  RiDashboardLine,
  RiMovie2Line,
  RiAddCircleLine,
  RiMovie2AiLine,
  RiLogoutBoxLine,
} from "react-icons/ri";
import { useNavigate } from "react-router-dom";

import { addmovies } from "../api/api";
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'

const AddMovie = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const [data, setData] = useState({
    name: "",
    duration: "",
    imdb: "",
    genre: "",
    language: "",
    release: "",
    timings: "",
    description:"",
    
    image: null,
    
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    setData({ ...data, image: e.target.files[0] });
  };

  const userid = localStorage.getItem("id");

  const submitMovie = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("duration", data.duration);
    formData.append("imdb", data.imdb);
    formData.append("genre", data.genre);
     formData.append("description", data.description);
    formData.append("language", data.language);
    formData.append("release", data.release);
    formData.append("timings", data.timings);
    formData.append("image", data.image);

    try {
      await addmovies(formData, userid);

      toast.success("Movie Added Successfully 🎬");
      setTimeout(()=>{
  navigate("/show");
      },1000)
    
    } catch (error) {
      console.log(error);
      toast.error("Movie upload failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
 <Toaster position="top-center" />
      {/* ✅ Sidebar */}
      <div className="fixed top-0 left-0 h-full w-72 bg-neutral-900 p-8 shadow-2xl">

        <h2 className="text-xl font-bold text-purple-400 mb-10 flex items-center gap-2">
          <RiMovie2AiLine /> CinePass
        </h2>

        <ul className="space-y-4">

          <li
            onClick={() => navigate("/ad")}
            className="flex items-center gap-3 hover:bg-neutral-800 p-2 rounded-lg cursor-pointer"
          >
            <RiDashboardLine /> Dashboard
          </li>

          <li
            onClick={() => navigate("/show")}
            className="flex items-center gap-3 hover:bg-neutral-800 p-2 rounded-lg cursor-pointer"
          >
            <RiMovie2Line /> Movies
          </li>

          <li className="flex items-center gap-3 bg-purple-600 p-2 rounded-lg cursor-pointer">
            <RiAddCircleLine /> Add Movie
          </li>

          <li
            onClick={logout}
            className="flex items-center gap-3 hover:bg-red-500/20 text-red-300 p-2 rounded-lg cursor-pointer mt-140"
          >
            <RiLogoutBoxLine /> Logout
          </li>

        </ul>
      </div>


      {/* ✅ Main Content */}
      <div className="flex-1 ml-72 p-8 ">

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-neutral-950 border-b border-neutral-800 mb-8">
          <h1 className="font-bold text-2xl">Add Movie</h1>
        </div>

        {/* Form Card */}
        <div className="bg-neutral-900 rounded-2xl p-8 max-w-4xl ml-50">

          <h2 className="text-gray-400 font-semibold mb-6">
            Basic Information
          </h2>

          <form onSubmit={submitMovie} className="space-y-6">

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Movie Name"
                required
                onChange={handleChange}
                className="bg-black p-3 rounded-lg border border-neutral-800 outline-none"
              />

              <input
                type="text"
                name="duration"
                placeholder="Duration"
                required
                onChange={handleChange}
                className="bg-black p-3 rounded-lg border border-neutral-800 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">

              <select
                name="genre"
                required
                onChange={handleChange}
                className="bg-black p-3 rounded-lg border border-neutral-800"
              >
                <option value="">Select Genre</option>
                <option>Action</option>
                <option>Comedy</option>
                <option>Drama</option>
                <option>Horror</option>
                <option>Sci-Fi</option>
              </select>

              <select
                name="language"
                required
                onChange={handleChange}
                className="bg-black p-3 rounded-lg border border-neutral-800"
              >
                <option value="">Select Language</option>
                <option>English</option>
                <option>Malayalam</option>
                <option>Tamil</option>
                <option>Hindi</option>
              </select>

            </div>

            <input
              type="date"
              name="release"
              required
              onChange={handleChange}
              className="w-full bg-black p-3 rounded-lg border border-neutral-800"
            />

            <input
              type="text"
              name="timings"
              placeholder="Show Timings"
              required
              onChange={handleChange}
              className="w-full bg-black p-3 rounded-lg border border-neutral-800"
            />

            <input
              type="text"
              name="imdb"
              placeholder="IMDb Rating"
              required
              onChange={handleChange}
              className="w-full bg-black p-3 rounded-lg border border-neutral-800"
            />

             <textarea
              type="text"
              name="description"
              placeholder="Details here!!"
              required
              onChange={handleChange}
              className="w-full bg-black p-3 rounded-lg border border-neutral-800"
            />

            <input
              type="file"
              name="image"
              required
              onChange={handleImage}
              className="w-full bg-black p-3 rounded-lg border border-neutral-800"
            />

            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-semibold"
            >
              Add Movie
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMovie;