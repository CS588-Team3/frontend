'use client'                     // NEED THIS to be able to embed HTML in TSX file
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import IngredientTable from '../../Components/IngredientTable';
import { useRouter, useSearchParams } from "next/navigation";
import Header from '@/app/Components/Header';
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://2npan3t75m.execute-api.us-east-1.amazonaws.com/dev',
});


export default function FoodPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [userId, setUserId] = useState('');

    useEffect(() => {
        const userIdParam = searchParams.get("userId");
        if (userIdParam) {
            setUserId(userIdParam);
            localStorage.setItem("userId", userIdParam); 
        };
        console.log("userId from searchParams:", userId);
    }, [searchParams]);

    if (!userId) {
        return <div>Loading...</div>;
        
    }

    return (

        <div className="min-h-screen bg-amber-50">

            <Header />

            <main className="flex items-start justify-center pt-24 pb-10">
                <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6">
                    <div >
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Hi {userId ? userId : "User"}</h2>
                </div>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">My Food List</h2>
                        <Link
                            href={`/Service/Food/addFood?userId=${userId}`}
                            className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded"
                        >
                            + Add Food
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <IngredientTable userId={userId} />
                    </div>
                </div>
            </main>
        </div>





    );
}

