// import React, { useState, useEffect } from 'react';
// import { APIRecipe } from "@/model";
// import axios from "axios";
// import Image from "next/image";
// import Link from 'next/link';

// const instance = axios.create({
//     baseURL: 'https://ef64mw8cgc.execute-api.us-east-1.amazonaws.com/dev',
// });

// export default function RelativeRecipeTable({ userId }: { userId: string }) {
//     const [recipe, setRecipe] = useState<APIRecipe[]>([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [redraw] = React.useState(0);

//     useEffect(() => {
//         const userid = userId || localStorage.getItem("userId");
//         if (!userid) return;

//         console.log("Fetching recipes for userId:", userid);

//         // loading from cache first
//         const cached = localStorage.getItem(`recipes_${userid}`);
//         const cacheTimestamp = localStorage.getItem(`recipes_${userid}_timestamp`);

//         // Invalidate cache after 1 hour
//         const cacheValid = cacheTimestamp && (Date.now() - parseInt(cacheTimestamp)) < 60 * 60 * 1000;

//         if (cached && cacheValid) {
//             console.log("Loaded recipes from cache");
//             setRecipe(JSON.parse(cached));
//             setIsLoading(false);
//             return;
//         }

//         // If no data from cache, fetch from API
//         instance.post('/generateAPIRecipe', { userId: userid })
//             .then(response => {
//                 console.log("Raw response:", response.data);
//                 const data = response.data;
//                 const recipes = data.recipes || [];

//                 const list: Array<APIRecipe> = recipes.map(
//                     (item: {
//                         recipeId: number;
//                         title: string;
//                         image: string;
//                         usedIngredients: string[];
//                         missedIngredients: string[];
//                         source: string
//                     }) =>
//                         new APIRecipe(
//                             item.recipeId,
//                             item.title,
//                             item.image,
//                             item.usedIngredients,
//                             item.missedIngredients,
//                             item.source
//                         )
//                 );

//                 // Cache the response
//                 localStorage.setItem(`recipes_${userid}`, JSON.stringify(list));
//                 localStorage.setItem(`recipes_${userid}_timestamp`, Date.now().toString());
//                 console.log("Recipes loaded from API");
//                 setRecipe(list);
//                 setIsLoading(false);
//                 console.log("Parsed recipes:", list);
//             })
//             .catch(err => {
//                 console.error(err);
//                 setIsLoading(false);
//             });
//     }, [userId, redraw]);



//     if (isLoading) return <div>Loading Recipe List...</div>;
//     if (!isLoading && recipe.length === 0) return <div>No recipe found yet.</div>;

//     return (
//         <div className="grid grid-cols-3 gap-4 p-4 ">
//             {recipe.map((r) => (
//                 <Link
//                     key={r.recipeId}
//                     href={{
//                         pathname: "/Service/Recipe",
//                         query: {
//                             recipeID: r.recipeId,
//                             recipeName: r.title,
//                             recipeImage: r.image,
//                             usedIngredients: JSON.stringify(r.usedIngredients),
//                             missedIngredients: JSON.stringify(r.missedIngredients),
//                             source: r.source,
//                             userId: userId,
//                             from: "RelativeRecipe"   
//                         }
//                     }}
//                 >
//                     <Image
//                         src={r.image}
//                         alt={r.title}
//                         width={160}
//                         height={160}
//                         className="object-cover rounded"
//                     />

//                     <p className="mt-2 text-center text-sm font-medium">{r.title}</p>
//                 </Link>
//             ))}
//         </div>
//     );
// }

'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { APIRecipe } from "@/model";
import axios from "axios";
import Image from "next/image";
import Link from 'next/link';

const instance = axios.create({
    baseURL: 'https://ef64mw8cgc.execute-api.us-east-1.amazonaws.com/dev',
});

interface APIRecipeItem {
    recipeId: number;
    title: string;
    image: string;
    usedIngredients: string[];
    missedIngredients: string[];
    source: string;
}

export default function RelativeRecipeTable({ userId }: { userId: string }) {
    const [recipe, setRecipe] = useState<APIRecipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [, forceRedraw] = useState(0);

    const getRecipesFromCache = useCallback((): APIRecipe[] | null => {
        if (!userId) return null;

        const cached = localStorage.getItem(`recipes_${userId}`);
        const timestamp = localStorage.getItem(`recipes_${userId}_timestamp`);
        if (cached && timestamp && Date.now() - parseInt(timestamp) < 60 * 60 * 1000) {
            try {
                return JSON.parse(cached) as APIRecipe[];
            } catch {
                return null;
            }
        }
        return null;
    }, [userId]);

    useEffect(() => {
        if (!userId) return;

        // Try loading from cache first
        const cachedRecipes = getRecipesFromCache();
        if (cachedRecipes) {
            setRecipe(cachedRecipes);
            setIsLoading(false);
        }

        // Fetch from API
        instance.post<{ recipes: APIRecipeItem[] }>('/generateAPIRecipe', { userId })
            .then(response => {
                const recipesData = response.data.recipes || [];
                const list: APIRecipe[] = recipesData.map(item =>
                    new APIRecipe(
                        item.recipeId,
                        item.title,
                        item.image,
                        item.usedIngredients,
                        item.missedIngredients,
                        item.source
                    )
                );

                setRecipe(list);
                setIsLoading(false);

                // Cache response
                localStorage.setItem(`recipes_${userId}`, JSON.stringify(list));
                localStorage.setItem(`recipes_${userId}_timestamp`, Date.now().toString());
            })
            .catch(err => {
                console.error("API error:", err);
                setIsLoading(false);
            });
    }, [userId, getRecipesFromCache, forceRedraw]);

    if (isLoading) return <div>Loading Recipe List...</div>;
    if (!isLoading && recipe.length === 0) return <div>No recipe found yet.</div>;

    return (
        <div className="grid grid-cols-3 gap-4 p-4">
            {recipe.map(r => (
                <Link
                    key={r.recipeId}
                    href={{
                        pathname: "/Service/Recipe",
                        query: {
                            recipeID: r.recipeId,
                            recipeName: r.title,
                            recipeImage: r.image,
                            usedIngredients: JSON.stringify(r.usedIngredients),
                            missedIngredients: JSON.stringify(r.missedIngredients),
                            source: r.source,
                            userId: userId,
                            from: "RelativeRecipe"
                        }
                    }}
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
    );
}
