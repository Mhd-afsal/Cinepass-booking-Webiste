import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { moviedetails } from "../api/api";
import { RiStarFill, RiTimeLine, RiGlobalLine, RiCalendarLine } from "react-icons/ri";

const MovieDetails = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState({});

  const ViewDetails = async () => {
    try {
      const data = await moviedetails(id);
      setDetails(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    ViewDetails();
  }, []);

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center p-10">

      <div className="max-w-6xl w-full flex gap-10">

        {/* Movie Poster */}
        <img
          src={details.image}
          alt=""
          className="w-72 h-[420px] object-cover rounded-xl shadow-lg"
        />

        {/* Movie Info */}
        <div className="flex-1 space-y-5">

          {/* Title */}
          <h1 className="text-4xl font-bold">
            {details.name}
          </h1>

          {/* Movie Info Row */}
          <div className="flex flex-wrap gap-5 text-gray-300 text-sm">

            <p className="flex items-center gap-1">
              <RiStarFill className="text-yellow-400" />
              {details.imdb}/10 (IMDb)
            </p>

            <p className="flex items-center gap-1">
              <RiTimeLine />
              {details.duration}
            </p>

            <p className="flex items-center gap-1">
              <RiGlobalLine />
              {details.language}
            </p>

            <p className="flex items-center gap-1">
              <RiCalendarLine />
              {details.release}
            </p>

            <span className="bg-gray-800 px-3 py-1 rounded-full text-xs">
              {details.genre}
            </span>

          </div>

     
          <p className="text-gray-300 leading-relaxed max-w-2xl">
            {details.description}
          </p>

         
          <div className="bg-neutral-900 p-6 rounded-xl mt-4">

            <h2 className="text-lg font-semibold mb-4">
              Select Show Time
            </h2>

            <div className="flex flex-wrap gap-3">

              {details.timings?.map((time, index) => (
                <button
                  key={index}
                  className="px-4 py-2 border border-gray-600 rounded-lg text-sm hover:border-white transition"
                >
                  {time}
                </button>
              ))}

            </div>

          </div>

         
         
<button
onClick={()=>navigate(`/booking/${details._id}`)}
className="w-full bg-purple-700 py-3 rounded-lg"
>
Book Tickets
</button>

        </div>

      </div>

    </div>
  );
};

export default MovieDetails;