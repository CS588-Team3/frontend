'use client'                     // NEED THIS to be able to embed HTML in TSX file
import React from 'react';
import Link from 'next/link';
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://hs26y2i773.execute-api.us-east-1.amazonaws.com/initial',
});



export default function HomePage() {
  return (
    <div className="grid grid-cols-5 min-h-screen">

      <div className="col-span-2 bg-amber-200 p-8 flex flex-col justify-center items-center h-full"> {/* 2/5 = 60% */}
        {/* Choose color https://tailwindcss.com/docs/colors#default-color-palette */}
        <div className="text-left space-y-2">
          <h1 className="text-6xl font-bold">Hello </h1>
          <p className="mt-10 text-xl">
          Start here to </p>
        <p className="text-xl">track the food in your fridge </p>
        <p className="text-xl">and get personalized recipe recommendations </p>
        <p className="text-xl">based on what you already have!</p>
        </div>
      </div>

      <div className="col-span-3 bg-gray-100 p-8 flex justify-center items-center"> {/* 3/5 = 40% */}
        <form className="max-w-xl w-full bg-white p-6 shadow-md rounded ">
        <h1 className="text-2xl font-bold text-center">Welcome Back!</h1>
        
       

        <div className='mb-3 mt-10'>
          <label htmlFor="email" className="text-gray-800">Email</label>
          <input
            type="email"
            id="email"
            name="email"
       
            
            required
         
            className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <div className='mb-3'>
          <label htmlFor="password" className="text-gray-800">Password</label>
          <input
            type="password"
            id="password"
            name="password"
    
            required

            className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <button type="submit" className="w-full bg-amber-950 text-white py-2 px-4 rounded-3xl hover:bg-amber-600 focus:outline-none">
          Login 
        </button>
       
        <p className="text-base mt-6 text-center">
          Don't have an account yet? <Link href="/" className="text-blue-500 hover:underline">Resgiter Now</Link>
        </p>

        

      </form>
        
      </div>

    </div>
  );}

