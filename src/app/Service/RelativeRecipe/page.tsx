'use client';
import Link from 'next/link';
import React, { useState, useEffect, Suspense } from 'react';
import { APIRecipe } from "@/model";
import Header from '@/app/Components/Header';
import Image from "next/image";
import { useSearchParams, useRouter } from 'next/navigation';
import { IoChevronBackCircleOutline } from "react-icons/io5";
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://ef64mw8cgc.execute-api.us-east-1.amazonaws.com/dev',
});


function RelativeRecipePageContent() {
    const searchParams = useSearchParams();
    const userId = searchParams.get("userId") || "";

    const ingredientName = searchParams.get("ingredientName") || "";
    console.log(ingredientName)
    const [recipe, setRecipe] = useState<APIRecipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const router = useRouter();

    console.log("searchParams entries:", [...searchParams.entries()]);

    // ---- Simple Local Storage Recipe Cache ----

    // 1 hour expiration
    const CACHE_TTL = 60 * 60 * 1000;

    // function getRecipesFromCache(userId: string, ingredient: string) {
    //     const key = `recipes_${userId}_${ingredient}`;
    //     const timestampKey = `${key}_timestamp`;

    //     try {
    //         const raw = localStorage.getItem(key);
    //         const timestamp = localStorage.getItem(timestampKey);

    //         if (!raw || !timestamp) return null;

    //         if (Date.now() - Number(timestamp) > CACHE_TTL) {
    //             localStorage.removeItem(key);
    //             localStorage.removeItem(timestampKey);
    //             return null;
    //         }

    //         return JSON.parse(raw);
    //     } catch {
    //         return null;
    //     }
    // }

    // function saveRecipesToCache(userId: string, ingredient: string, recipes: APIRecipe[]) {
    //     const key = `recipes_${userId}_${ingredient}`;
    //     const timestampKey = `${key}_timestamp`;

    //     localStorage.setItem(key, JSON.stringify(recipes));
    //     localStorage.setItem(timestampKey, Date.now().toString());
    // }

useEffect(() => {
    const getRecipesFromCache = (userId: string, ingredient: string): APIRecipe[] | null => {
        const key = `recipes_${userId}_${ingredient}`;
        const timestampKey = `${key}_timestamp`;

        try {
            const raw = localStorage.getItem(key);
            const timestamp = localStorage.getItem(timestampKey);

            if (!raw || !timestamp) return null;

            if (Date.now() - Number(timestamp) > CACHE_TTL) {
                localStorage.removeItem(key);
                localStorage.removeItem(timestampKey);
                return null;
            }

            return JSON.parse(raw) as APIRecipe[];
        } catch {
            return null;
        }
    };

    const uid = userId || localStorage.getItem("userId");
    if (!uid || !ingredientName) return;

    const cached = getRecipesFromCache(uid, ingredientName);
    if (cached) {
        setRecipe(cached);
        setIsLoading(false);
        return;
    }

    instance.post('/generateAPIRecipe', { userId: uid, ingredients: ingredientName })
        .then(response => {
            const recipes = response.data?.recipes || [];
            const list: APIRecipe[] = recipes.map((item: { recipeId: number; title: string; image: string; usedIngredients: string[]; missedIngredients: string[]; source: string; }) =>
                new APIRecipe(
                    item.recipeId,
                    item.title,
                    item.image,
                    item.usedIngredients,
                    item.missedIngredients,
                    item.source
                )
            );

            // Save to localStorage
            localStorage.setItem(`recipes_${uid}_${ingredientName}`, JSON.stringify(list));
            localStorage.setItem(`recipes_${uid}_${ingredientName}_timestamp`, Date.now().toString());

            setRecipe(list);
            setIsLoading(false);
        })
        .catch(err => {
            console.error(err);
            setIsLoading(false);
        });

}, [userId, ingredientName]);



if (isLoading) return <div>Loading Recipe List...</div>;
if (!isLoading && recipe.length === 0) return <div>No recipe found yet.</div>;




return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
        {/* --- Header --- */}
        <Header />

        <div className="flex flex-1">


            {/* --- Main Content --- */}
            <main className="flex-1 flex flex-col justify-start items-center p-10 overflow-y-auto">

                {/* Back Button */}
                {/* Back Button */}
                <div className="w-full max-w-4xl flex">
                    <button
                        className="flex items-center gap-2 bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded w-fit"
                        onClick={() =>
                            router.push(`/Service/Food?userId=${localStorage.getItem('userId')}&tab=Food`)
                        }
                    >
                        <IoChevronBackCircleOutline className="text-xl" />
                        Back to Food List
                    </button>
                </div>
                {/* Recipe list */}
                <div className="grid grid-cols-3 gap-4 p-4 w-full max-w-4xl">
                    {recipe.map((r) => (
                        <Link
                            key={r.recipeId}
                            href={`/Service/Recipe?recipeID=${r.recipeId}&recipeName=${encodeURIComponent(r.title)}&recipeImage=${encodeURIComponent(r.image)}&usedIngredients=${encodeURIComponent(JSON.stringify(r.usedIngredients))}&missedIngredients=${encodeURIComponent(JSON.stringify(r.missedIngredients))}&source=${encodeURIComponent(r.source)}&userId=${userId}`}
                            className="flex flex-col items-center bg-white shadow-md rounded p-2 hover:shadow-lg transition"
                        >
                            <Image
                                src={r.image}
                                alt={r.title}
                                width={160}
                                height={160}
                                className="object-cover rounded"
                            />

                            <p className="mt-2 text-center text-sm font-medium">{r.title}</p>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    </div>
);
    }

export default function RelativeRecipePage() {
    return (
        <Suspense fallback={<div>Loading Food Page...</div>}>
            <RelativeRecipePageContent />
        </Suspense>
    );
}
