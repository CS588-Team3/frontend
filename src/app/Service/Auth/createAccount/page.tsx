'use client'
import Link from 'next/link';
import { signUp } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/utils/get-error-message";
import { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import axios from 'axios';

const instance = axios.create({
  baseURL: 'https://sw77524xya.execute-api.us-east-1.amazonaws.com/dev',
});


export default function CreateAccountForm() {
  const router = useRouter();
  //const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  async function handleCreateAccount(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    const formData = new FormData(e.currentTarget);

    try {
      const firstName = String(formData.get("firstname"));
      const lastName = String(formData.get("lastname"));
      const email = String(formData.get("email"));
      const password = String(formData.get("password"));

      // Step 1: Sign up in Cognito
      const { userId } = await signUp({
        username: email,
        password,
        options: {
          userAttributes: {
            email,
            given_name: firstName,
            family_name: lastName,
          },
          autoSignIn: true,
        },
      });
      setMessage("Sending verification code to your email address...");

      console.log("Signup success:", userId);

      // Step 2: Store in your database via Lambda API
      const dbResponse = await instance.post("/createAccount", {
        userId,
        firstName,
        lastName,
        email,
      });
      console.log("dbResponse:", dbResponse);

      if (dbResponse.data.statusCode === 200) {
        console.log("User stored successfully in database.");
        
        router.push(`/Service/Auth/verifyEmail?email=${encodeURIComponent(email)}`);
      } else {
        console.error("Database error:", dbResponse.data);
        alert("Account created but failed to store in database.");
      }

    } catch (error: unknown) {
      if (error instanceof Error && error.name === "UsernameExistsException") {
      alert("An account with this email already exists. Please log in instead.");
      return;
    }
      console.error("Signup error:", error);
      alert(getErrorMessage(error));
    }
  }


  return (
    <div className="bg-amber-200 p-8 flex flex-col justify-center items-center min-h-screen">
      <form
        onSubmit={handleCreateAccount}
        className="max-w-md w-full bg-white p-6 shadow-md rounded"
      >
        <h1 className="text-2xl font-bold text-center">Create Account</h1>

        <div className='mb-3 mt-10'>
          <label htmlFor="firstname" className="text-gray-800">First Name</label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <div className='mb-3'>
          <label htmlFor="lastname" className="text-gray-800">Last Name</label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            required
            className="mt-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <div className='mb-3'>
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

        <div className="mb-3">
          <ul className="text-sm text-gray-600 mt-2 list-disc list-inside">
            <li>Minimum length: 8 characters</li>
            <li>At least one uppercase letter</li>
            <li>At least one lowercase letter</li>
            <li>At least one number</li>
            <li>At least one special character: <span className="font-mono">! @ # $ % ^ & * ( )</span></li>
          </ul>
        </div>

        <button type='submit' className='mb-2 w-full bg-amber-950 text-white py-2 px-4 rounded-3xl hover:bg-amber-600 focus:outline-none'>
          Create Account
        </button>

        {/* <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded-3xl focus:outline-none transition-all 
            ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-amber-950 text-white hover:bg-amber-600"}
          `}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button> */}

        {message && (
          <p className="text-center mt-4 text-sm text-gray-700">{message}</p>
        )}

        <p className="text-base mt-6 text-center">
          Already have an account?{" "}
          <Link href="/Service/Auth/login" className="text-blue-500 hover:underline">
            Login Now
          </Link>
        </p>
      </form>
    </div>
  );

}