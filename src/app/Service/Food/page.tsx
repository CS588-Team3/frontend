'use client'
import Link from 'next/link';
import React, { useState, useEffect, Suspense } from 'react';
import IngredientTable from '../../Components/IngredientTable';
import Header from '@/app/Components/Header';
import { useSearchParams } from "next/navigation";

function FoodPageContent() {
    const searchParams = useSearchParams();
    const [userId, setUserId] = useState('');

    useEffect(() => {
        const userIdParam = searchParams.get("userId");
        if (userIdParam) {
            setUserId(userIdParam);
            localStorage.setItem("userId", userIdParam);
        }
        console.log("userId from searchParams:", userIdParam);
    }, [searchParams]);

    return (
        <div className="min-h-screen bg-amber-50">
            <Header />

            <main className="flex items-start justify-center pt-24 pb-10">
                <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        Hi {userId}
                    </h2>

                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            My Food List
                        </h2>
                        <Link
                            href={`/Service/Food/addFood?userId=${userId}`}
                            className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded"
                        >
                            + Add Food
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        {userId && <IngredientTable userId={userId} />}
                    </div>
                </div>
            </main>
        </div>
    );
}

export default function FoodPage() {
  return (
    <Suspense fallback={<div>Loading Food Page...</div>}>
      <FoodPageContent />
    </Suspense>
  );
}