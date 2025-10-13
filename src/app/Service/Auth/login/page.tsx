'use client';

import React, { useState } from 'react';
import { signIn, getCurrentUser } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://sw77524xya.execute-api.us-east-1.amazonaws.com/dev',
});

export default function LogInPage() {
  const router = useRouter();

  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage(null);
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));

    try {
      // Step 1: Sign in with AWS Cognito
      await signIn({ username: email, password });

      const currentUser = await getCurrentUser();
      const userId = currentUser.userId; //retrieve userID from Cognito 
      console.log("User signed in with ID:", userId);

      // Step 2: Redirect to user dashboard
      setMessage("Login successful! Redirecting...");
      setTimeout(() => router.push(`/Service/Food?userId=${encodeURIComponent(userId)}`), 1500);
    } catch (error: any) {
      console.error("Login error:", error);

      if (error.name === "UserNotConfirmedException") {
        setMessage("Please verify your email before logging in.");
      } else if (error.name === "NotAuthorizedException") {
        setMessage("Incorrect email or password.");
      } else if (error.name === "UserNotFoundException") {
        setMessage("No account found with this email.");
      } else {
        setMessage(error.message || "An unknown error occurred.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-amber-200 p-8 flex flex-col justify-center items-center min-h-screen">
      <form
        onSubmit={handleLogin}
        className="max-w-md w-full bg-white p-6 shadow-md rounded"
      >
        <h1 className="text-2xl font-bold text-center">Welcome Back!</h1>

        <div className='mb-3 mt-10'>
          <label htmlFor="email" className="text-gray-800">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

      
        <div className="mb-3 relative">
          <label htmlFor="password" className="text-gray-800">
            Password
          </label>
          <input
            type={showPassword ? "text" : "password"}
            id="password"
            name="password"
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 pr-10"
          />
          <span
            className="absolute right-3 top-1/2  cursor-pointer text-gray-500 mt-1"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <FaRegEyeSlash style={{ fontSize: '24px' }} /> : <FaRegEye style={{ fontSize: '24px' }}/> }
          </span>
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded-3xl focus:outline-none transition-all 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-amber-950 text-white hover:bg-amber-600"}
          `}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {message && (
          <p className="text-center mt-4 text-sm text-gray-700">{message}</p>
        )}

        <p className="text-base mt-6 text-center">
          Don’t have an account yet?{" "}
          <Link href="/Service/Auth/createAccount" className="text-blue-500 hover:underline">
            Register Now
          </Link>
        </p>
      </form>
    </div>
  );
}
