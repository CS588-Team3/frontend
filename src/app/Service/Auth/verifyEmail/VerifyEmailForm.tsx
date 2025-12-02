'use client'
import React, { useState, useEffect } from 'react';
import { confirmSignUp, resendSignUpCode } from "aws-amplify/auth";
import { useRouter, useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  // If the user came from the signup page, prefill their email
  useEffect(() => {
    const emailParam = searchParams.get("email");
    if (emailParam) setEmail(emailParam);
  }, [searchParams]);

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage('');

    try {
      await confirmSignUp({
        username: email,
        confirmationCode: code,
      });
      setMessage("Thank you for verify your Email!\nAutomatically switching to Login Page...");
      // Redirect to login after short delay
      setTimeout(() => router.push("/Service/Auth/login"), 1500);
    } catch (error: unknown) {
      console.error("Verification error:", error);
      if (error && typeof error === "object" && "name" in error) {
        const err = error as { name?: string; message?: string };
        if (err.name === "CodeMismatchException") {
          setMessage("Invalid verification code. Please try again.");
        } else if (err.name === "ExpiredCodeException") {
          setMessage("Code expired. Please request a new one.");
        } else {
          setMessage(err.message || "An unknown error occurred.");
        }
      } else {
        setMessage("An unexpected error occurred.");
      }
    }
  }

  async function handleResendCode() {
    setMessage('');
    try {
      await resendSignUpCode({ username: email });
      setMessage("A new verification code has been sent to your email.");
    } catch (error) {
      console.error("Resend code error:", error);
      setMessage("Failed to resend code. Please try again.");
    }
  }

  return (
    <div className="bg-amber-200 p-8 flex flex-col justify-center items-center min-h-screen">
      <form
        onSubmit={handleVerify}
        className="max-w-md w-full bg-white p-6 shadow-md rounded "
      >
        <h1 className="text-2xl font-bold text-center">Verify Email</h1>

        <div className='mb-3 mt-10'>
          <label htmlFor="email" className="text-gray-800">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            readOnly={!!searchParams.get("email")}  // lock if prefilled
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <div className='mb-3'>
          <label htmlFor="code" className="text-gray-800">Verification Code</label>
          <input
            type="text"
            id="code"
            name="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
            className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-amber-950 text-white py-2 px-4 rounded-3xl hover:bg-amber-600 focus:outline-none"
        >
          Verify Email
        </button>

        <button
          type="button"
          onClick={handleResendCode}
          className="w-full mt-3 text-blue-600 hover:underline text-sm"
        >
          Resend Code
        </button>

        {message && (
          <p className="text-center mt-4 text-sm text-gray-700">{message}</p>
        )}
      </form>
    </div>
  );
}
