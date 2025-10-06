'use client'
import Link from 'next/link';
import { signUp } from "aws-amplify/auth";
import { useRouter } from "next/navigation";
import { getErrorMessage } from "@/utils/get-error-message";
import axios from 'axios';

const instance = axios.create({
    baseURL: 'https://hs26y2i773.execute-api.us-east-1.amazonaws.com/initial',
});

// const instance = axios.create({
//   baseURL: 'https://sw77524xya.execute-api.us-east-1.amazonaws.com/dev',
// });

export default function CreateAccountForm() {
    const router = useRouter();

    async function handleCreateAccount(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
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

            console.log("Signup success:", userId);

            // Step 2: Store in your database via Lambda API
            const dbResponse = await instance.post("/createAccount", {
                userId,
                firstName,
                lastName,
                email,
            });

            if (dbResponse.data.statusCode === 200) {
                console.log("User stored successfully in database.");
                router.push(`/Auth/verifyEmail?email=${encodeURIComponent(email)}`);
            } else {
                console.error("Database error:", dbResponse.data);
                alert("Account created but failed to store in database.");
            }

        } catch (error: any) {
            if (error.name === "UsernameExistsException") {
                console.error("This email is already registered.");
                alert("An account with this email already exists. Please log in instead.");
                return;
            }
            console.error("Signup error:", error);
            alert(getErrorMessage(error));
        }
    }



    return (
        <form
            onSubmit={handleCreateAccount}
            className="max-w-md w-full bg-white p-6 shadow-md rounded ">
            <h1 className="text-2xl font-bold text-center">Create Account</h1>
            <div className='mb-3 mt-10'>
                <label htmlFor="firstname" className="text-gray-800">First Name</label>
                <input
                    type="firstname"
                    id="firstname"
                    name="firstname"
                    required
                    className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
                />
            </div>
            <div className='mb-3'>
                <label htmlFor="lastname" className="text-gray-800">Last Name</label>
                <input
                    type="lastname"
                    id="lastname"
                    name="lastname"
                    required
                    className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
                />
            </div>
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
                <label htmlFor="password" className="text-gray-800">Password</label>
                <input
                    type="password"
                    id="password"
                    name="password"
                    required
                    className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
                />
            </div>
            {/* <div className='mb-3'>
                <label htmlFor="password" className="text-gray-800">Re-Enter Password</label>
                <input
                    type="repassword"
                    id="repassword"
                    name="repassword"
                    required
                    className="mt-2 block w-full px-3 py-2 border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"
                />
            </div> */}
            <button type="submit" className="w-full bg-amber-950 text-white py-2 px-4 rounded-3xl hover:bg-amber-600 focus:outline-none">
                Create Account
            </button>
            <p className="text-base mt-6 text-center">
                Already have an account? <Link href="/Auth/login" className="text-blue-500 hover:underline">Login Now</Link>
            </p>

        </form>

    )
}