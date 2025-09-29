'use client'                     // NEED THIS to be able to embed HTML in TSX file
import React, { useState }  from 'react';


import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://hs26y2i773.execute-api.us-east-1.amazonaws.com/initial',
});


export default function HomePage() {



  return (
    <div className="bg-amber-200 p-8 flex flex-col justify-center items-center h-full">
<form
            // onSubmit={handleVerify}
            className="max-w-md w-full bg-white p-6 shadow-md rounded ">
            <h1 className="text-2xl font-bold text-center">Verify Email</h1>
            <div className='mb-3'>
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
                <label htmlFor="password" className="text-gray-800">Code</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
                />
            </div>
            <button type="submit" className="w-full bg-amber-950 text-white py-2 px-4 rounded-3xl hover:bg-amber-600 focus:outline-none">
                Verify Email
            </button>
        </form>
      

    </div>
  );}

