'use client'                     // NEED THIS to be able to embed HTML in TSX file
import React, { useState }  from 'react';
import CreateAccountForm from './ui/createAccountForm'

import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://hs26y2i773.execute-api.us-east-1.amazonaws.com/initial',
});


export default function HomePage() {

  return (
    <div className="grid grid-cols-5 min-h-screen">

      <div className="col-span-3 bg-amber-200 p-8 flex flex-col justify-center items-center h-full"> {/* 3/5 = 60% */}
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

      <div className="col-span-2 bg-gray-100 p-8 flex justify-center items-center"> {/* 2/5 = 40% */}
        <CreateAccountForm/>
      </div>

    </div>
  );}

