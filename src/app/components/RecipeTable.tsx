import React, { useState, useEffect } from 'react';
import { APIRecipe } from "@/model";
import axios from "axios";
import Image from "next/image";
import Link from 'next/link';

const instance = axios.create({
    baseURL: 'https://ef64mw8cgc.execute-api.us-east-1.amazonaws.com/dev',
});

// Simple hash function for content comparison
const generateHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        hash = (hash << 5) - hash + str.charCodeAt(i);
        hash |= 0;
    }
    return hash.toString();
};

export default function RecipeTable({ userId }: { userId: string }) {
    const [recipe, setRecipe] = useState<APIRecipe[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const userid = userId || localStorage.getItem("userId");
        if (!userid) return;

        console.log("Fetching recipes for userId:", userid);

        // Load cache
        const cached = localStorage.getItem(`recipes_${userid}`);
        const cachedHash = localStorage.getItem(`recipes_${userid}_hash`);
        const cacheTimestamp = localStorage.getItem(`recipes_${userid}_timestamp`);

        // Invalidate cache after 1 hour
        const cacheValid =
            cacheTimestamp &&
            Date.now() - parseInt(cacheTimestamp) < 60 * 60 * 1000;

        // If cache exists, load it immediately for fast UI
        if (cached && cacheValid) {
            console.log("Loaded recipes from cache");
            setRecipe(JSON.parse(cached));
            setIsLoading(false);
        }

        // Always fetch new data from the API to check for updates
        instance
            .post("/generateAPIRecipe", { userId: userid })
            .then((response) => {
                console.log("API response received:", response.data);
                const recipes = response.data.recipes || [];

                const list: Array<APIRecipe> = recipes.map(
                    (item: {
                        recipeId: number;
                        title: string;
                        image: string;
                        usedIngredients: string[];
                        missedIngredients: string[];
                        source: string;
                    }) =>
                        new APIRecipe(
                            item.recipeId,
                            item.title,
                            item.image,
                            item.usedIngredients,
                            item.missedIngredients,
                            item.source
                        )
                );

                // Compute hash of new data
                const newHash = generateHash(JSON.stringify(list));

                // If cache exists and data is unchanged → don't update UI
                if (cached && cachedHash === newHash) {
                    console.log("No new recipe updates. Cache is fresh.");
                    return;
                }

                console.log("New/updated recipes found. Refreshing cache.");

                // Update cache
                localStorage.setItem(`recipes_${userid}`, JSON.stringify(list));
                localStorage.setItem(`recipes_${userid}_timestamp`, Date.now().toString());
                localStorage.setItem(`recipes_${userid}_hash`, newHash);

                // Update UI
                setRecipe(list);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setIsLoading(false);
            });
    }, [userId]);

    if (isLoading) return <div>Loading Recipe List...</div>;
    if (!isLoading && recipe.length === 0) return <div>No recipe found yet.</div>;

    return (
        <div className="grid grid-cols-3 gap-4 p-4">
            {recipe.map((r) => (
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
                            from: "FoodRecipeTab"   
                        }
                    }}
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
// import React, { useState, useEffect } from 'react';
// import { APIRecipe } from "@/model";
// import axios from "axios";
// import Image from "next/image";
// import Link from 'next/link';

// const instance = axios.create({
//     baseURL: 'https://ef64mw8cgc.execute-api.us-east-1.amazonaws.com/dev',
// });

// export default function RecipeTable({ userId }: { userId: string }) {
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
//                     href={`/Service/Recipe?recipeID=${r.recipeId}&recipeName=${encodeURIComponent(r.title)}&recipeImage=${encodeURIComponent(r.image)}&usedIngredients=${encodeURIComponent(JSON.stringify(r.usedIngredients))}&missedIngredients=${encodeURIComponent(JSON.stringify(r.missedIngredients))}&source=${encodeURIComponent(r.source)}&userId=${userId}`}
//                     className="flex flex-col items-center bg-white shadow-md rounded p-2 hover:shadow-lg transition"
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
