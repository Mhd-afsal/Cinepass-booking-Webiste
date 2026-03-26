import React, { useEffect, useState } from "react";
import im2 from "../images/b.jpg";

import { RiMovie2AiLine, RiStarFill } from "react-icons/ri";

import {  userview } from "../api/api";
import { useNavigate } from "react-router-dom";

const UserHome = () => {

const id = localStorage.getItem("id");
  const[userView,setuserView]=useState([])

  const navigate=useNavigate()

  const adView = async () => {
      try {
        const data = await userview(id);
        setuserView(data);
      } catch (error) {
        console.log(error);
      }
    };
  
    useEffect(() => {
      adView();
    }, []);
  return (
    <div className="relative w-full h-screen">
      
      {/* Background Image */}
      <img
        className="w-full object-cover"
        src={im2}
        alt=""
      />

   
      

   
<div className="absolute top-50 left-190 z-10">
  
  <h1 className="text-9xl font-[Anton] text-[#E50914] flex items-center gap-3 font-extrabold -ml-20">
    <RiMovie2AiLine className="text-white text-8xl" />
    CinePass
  </h1>

  <p className="text-white text-2xl tracking-widest mt-2 ml-20 font-bold">
    Book Your Movie Experience
  </p>

</div>

 <div className="w-full px-20 py-20">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-center mb-12 text-purple-400">
          Now Showing
        </h1>

        {/* Movie Grid */}
        <div className="grid grid-cols-1  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 w-full">

          {userView.map((item) => (

            <div
              key={item._id}
              className="bg-neutral-900 rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition duration-300"
            >

              {/* Movie Image */}
              <img
                src={item.image}
                alt=""
                className="w-full h-56 object-cover"
              />

              {/* Movie Info */}
              <div className="p-4">

                <h2 className="text-lg font-bold text-white">{item.name}</h2>

                <p className="text-gray-400 text-sm">
                  {item.genre}, {item.language}
                </p>

                <div className="flex justify-between items-center mt-2">

                  <p className="flex items-center gap-1 text-yellow-400">
                    <RiStarFill />
                    {item.imdb}
                  </p>

                  <p className="text-gray-400 text-sm">
                    {item.duration}
                  </p>

                </div>

                {/* Button */}
              <button
  onClick={() => navigate(`/details/${item._id}`)}
  className="mt-4 w-full bg-purple-600 hover:bg-purple-700 py-2 rounded-lg transition"
>
  View Details
</button>
              </div>
            </div>

          ))}

        </div>

      </div>

      

   </div>
  );
};

export default UserHome;