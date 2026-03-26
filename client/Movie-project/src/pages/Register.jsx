import React, { act, useState } from "react";
import { RiMovie2AiLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";
import { userregister } from "../api/api";
import { Toaster } from 'react-hot-toast'
import toast from 'react-hot-toast'
const Register = () => {
  const [data, setdata] = useState({});

  const navigate=useNavigate()

  const handleChange = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value });
  };


  let datawithusertype={
    ...data,
    role:"user"
  }

  const RegData = async(e) => {
    e.preventDefault();

    try{

      const response=await userregister(datawithusertype)
      toast.success('Registered successfully 🎉')

      setTimeout(()=>{
          navigate('/login')
      },2000)
    }catch(error){
console.log(error.message);
toast.error(error.message)

    }
    setdata(data)
    console.log(data);
  
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
       <Toaster position="top-center" />
      <form
        onSubmit={RegData}
        className="bg-neutral-900 w-[420px] rounded-2xl shadow-xl p-8 text-white"
      >
        <div className="flex justify-center mb-4">
          <div className="bg-purple-400 w-16 h-16 rounded-full flex items-center justify-center">
            <RiMovie2AiLine className="text-3xl text-black" />
          </div>
        </div>

        <h2 className="text-xl font-bold text-center">Create Account</h2>
        <p className="text-sm text-center text-gray-300 mb-6">
          Your seat to entertainment starts here
        </p>

        <div className="flex gap-3 mb-3">
          <input
            type="text"
            name="fname"
            placeholder="First Name"
            onChange={handleChange}
            className="w-1/2 bg-neutral-700 p-2 rounded-lg focus:outline-none hover:bg-neutral-600 hover:shadow-[0_0_8px_#BE5EED] transition"
          />

          <input
            type="text"
            name="lname"
            placeholder="Last Name"
            onChange={handleChange}
            className="w-1/2 bg-neutral-700 p-2 rounded-lg focus:outline-none hover:bg-neutral-600 hover:shadow-[0_0_8px_#BE5EED] transition"
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          className="w-full bg-neutral-700 p-2 rounded-lg mb-3 focus:outline-none hover:bg-neutral-600 hover:shadow-[0_0_8px_#BE5EED] transition"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full bg-neutral-700 p-2 rounded-lg mb-5 focus:outline-none hover:bg-neutral-600 hover:shadow-[0_0_8px_#BE5EED] transition"
        />

        <button
          type="submit"
          className="w-full bg-purple-500 hover:bg-purple-600 p-3 rounded-lg font-semibold  hover:shadow-[0_0_18px_#BE5EED] hover:scale-[1.03] transition"
        >
          Create My Account →
        </button>

        <p onClick={()=>navigate('/login')} className="text-center text-sm text-gray-400 mt-4">
          Already have an account?{" "}
          <span className="text-purple-400 cursor-pointer">Sign In</span>
        </p>
      </form>
    </div>
  );
};

export default Register;
