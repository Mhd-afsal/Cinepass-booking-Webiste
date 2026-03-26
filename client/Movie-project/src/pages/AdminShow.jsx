import React, { useEffect, useRef, useState } from "react";
import {
  RiMenuLine,
  RiAddCircleLine,
  RiMovie2AiLine,
  RiLogoutBoxLine,
  RiDashboardLine,
  RiMovie2Line,
  RiUser3Line,
} from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { adminView } from "../api/api";

const AdminShow = () => {
  const id = localStorage.getItem("id");
  const [movies, setMovies] = useState([]);

  const [editId, setEditId] = useState(null);

  const [editData, setEditData] = useState({
    name: "",
    duration: "",
    imdb: "",
    genre: "",
    language: "",
    release: "",
    timings: [],
    image: null,
  });

  const sidebarRef = useRef();
  const navigate = useNavigate();

  /* ===== Fetch Movies ===== */
  const adView = async () => {
    try {
      const data = await adminView(id);
      setMovies(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    adView();
  }, []);

  /* ===== Delete ===== */
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/admin/deletemovie/${id}`);
    adView();
  };

  /* ===== Edit Click ===== */
  const handleEditClick = (item) => {
    setEditId(item._id);
    setEditData({
      name: item.name,
      duration: item.duration,
      imdb: item.imdb,
      genre: item.genre,
      language: item.language,
      release: item.release,
      timings: item.timings || [],
      image: null,
    });
  };

  /* ===== Update ===== */
  const handleUpdate = async (id) => {
    const formData = new FormData();

    formData.append("name", editData.name);
    formData.append("duration", editData.duration);
    formData.append("imdb", editData.imdb);
    formData.append("genre", editData.genre);
    formData.append("language", editData.language);
    formData.append("release", editData.release);

    editData.timings.forEach((time) => {
      formData.append("timings", time);
    });

    if (editData.image) {
      formData.append("image", editData.image);
    }

    await axios.put(
      `http://localhost:5000/admin/updatemovie/${id}`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );

    setEditId(null);
    adView();
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

 return (
  <div className="flex bg-black min-h-screen text-white">

    {/* ===== SIDEBAR ===== */}
    <div className="w-64 left-0 bg-neutral-950 border-r border-neutral-800 p-6 fixed h-full">
      <h2 className="text-2xl font-bold text-purple-500 mb-10 flex items-center gap-2">
        <RiMovie2AiLine className="text-3xl" /> CinePass
      </h2>

      <ul className="space-y-6 text-gray-300">
        <li
          onClick={() => navigate("/ad")}
          className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition"
        >
          <RiDashboardLine /> Dashboard
        </li>

        <li className="flex items-center gap-3 text-purple-500">
          <RiMovie2Line /> Movies
        </li>

        <li
          onClick={() => navigate("/add")}
          className="flex items-center gap-3 cursor-pointer hover:text-purple-400 transition"
        >
          <RiAddCircleLine /> Add Movie
        </li>

        <li
          onClick={logout}
          className="flex items-center gap-3 cursor-pointer text-red-400 hover:text-red-500 transition mt-150"
        >
          <RiLogoutBoxLine /> Logout
        </li>
      </ul>
    </div>

    {/* ===== MAIN CONTENT ===== */}
    <div className="flex-1 ml-64 p-10">
      <h1 className="text-3xl font-bold mb-8 text-purple-400">
        Movie Management
      </h1>

      <div className="space-y-8">
        {movies.map((item) => (
          <div
            key={item._id}
            className="bg-neutral-900 rounded-2xl shadow-lg p-6 flex gap-8 hover:shadow-purple-900/20 transition"
          >

            {/* ===== BIGGER IMAGE ===== */}
            <img
              src={item.image}
              className="w-48 h-64 object-cover rounded-xl"
              alt=""
            />

            {/* ===== DETAILS SECTION ===== */}
            <div className="flex-1">

              {editId === item._id ? (
                <div className="grid grid-cols-2 gap-4">

                  <input
                    value={editData.name}
                    onChange={(e) =>
                      setEditData({ ...editData, name: e.target.value })
                    }
                    className="bg-black p-3 rounded-lg"
                    placeholder="Name"
                  />

                  <input
                    value={editData.duration}
                    onChange={(e) =>
                      setEditData({ ...editData, duration: e.target.value })
                    }
                    className="bg-black p-3 rounded-lg"
                    placeholder="Duration"
                  />

                {/* Genre Dropdown */}
<select
  value={editData.genre}
  onChange={(e) =>
    setEditData({ ...editData, genre: e.target.value })
  }
  className="bg-black p-3 rounded-lg border border-neutral-800"
>
  <option value="">Select Genre</option>
  <option value="Action">Action</option>
  <option value="Comedy">Comedy</option>
  <option value="Drama">Drama</option>
  <option value="Horror">Horror</option>
  <option value="Sci-Fi">Sci-Fi</option>
</select>

{/* Language Dropdown */}
<select
  value={editData.language}
  onChange={(e) =>
    setEditData({ ...editData, language: e.target.value })
  }
  className="bg-black p-3 rounded-lg border border-neutral-800"
>
  <option value="">Select Language</option>
  <option value="English">English</option>
  <option value="Malayalam">Malayalam</option>
  <option value="Tamil">Tamil</option>
  <option value="Hindi">Hindi</option>
</select>

                  <input
                    value={editData.release}
                    onChange={(e) =>
                      setEditData({ ...editData, release: e.target.value })
                    }
                    className="bg-black p-3 rounded-lg"
                    placeholder="Release"
                  />

                  <input
                    value={editData.timings.join(",")}
                    onChange={(e) =>
                      setEditData({
                        ...editData,
                        timings: e.target.value.split(","),
                      })
                    }
                    className="bg-black p-3 rounded-lg"
                    placeholder="Timings"
                  />

                  <textarea
                    value={editData.imdb}
                    onChange={(e) =>
                      setEditData({ ...editData, imdb: e.target.value })
                    }
                    className="bg-black p-1 rounded-lg col-span-1"
                    placeholder="IMDb Rating"
                  />

                  <input
                    type="file"
                    onChange={(e) =>
                      setEditData({ ...editData, image: e.target.files[0] })
                    }
                    className="bg-black p-3 rounded-lg col-span-2"
                  />

                  <div className="flex gap-4 col-span-2 mt-2">
                    <button
                      onClick={() => handleUpdate(item._id)}
                      className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg transition"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="bg-gray-600 hover:bg-gray-700 px-6 py-2 rounded-lg transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">

                  <h2 className="text-2xl font-semibold text-purple-400">
                    {item.name}
                  </h2>

                  <div className="grid grid-cols-2 gap-y-2 text-gray-300 mt-3">

                    <p><span className="text-gray-500">Duration:</span> {item.duration}</p>
                    <p><span className="text-gray-500">Genre:</span> {item.genre}</p>
                    <p><span className="text-gray-500">Language:</span> {item.language}</p>
                    <p><span className="text-gray-500">Release:</span> {item.release}</p>
                    <p className="col-span-2">
                      <span className="text-gray-500">Timings:</span>{" "}
                      {item.timings?.join(", ")}
                    </p>
                  </div>

                  <p className="text-gray-300 mt-4"><span className="text-gray-500">IMDb Rating</span>
                    {item.imdb}
                  </p>

                  <div className="flex gap-4 mt-6">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg transition"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </div>

                </div>
              )}

            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
};

export default AdminShow;