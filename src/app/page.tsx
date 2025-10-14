'use client'                     // NEED THIS to be able to embed HTML in TSX file
import React from 'react';
import Link from 'next/link';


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

      <div className="col-span-2 bg-gray-100 p-8 flex flex-col justify-center items-center space-y-10">
        <Link
          href="/Service/Auth/createAccount"
          className="w-48 text-center bg-amber-950 hover:bg-amber-500 text-white px-3 py-2 rounded transition-all"
        >
          Create Account
        </Link>
        <Link
          href="/Service/Auth/login"
          className="w-48 text-center bg-amber-950 hover:bg-amber-500 text-white px-3 py-2 rounded transition-all"
        >
          Log In
        </Link>
      </div>

    </div>
  );
}

