'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { APIRecipeInstruction } from "@/model";
import axios from "axios";
import Image from "next/image";
// import Header from '@/app/Components/Header';
import { useSearchParams, useRouter } from "next/navigation";
import { IoChevronBackCircleOutline } from "react-icons/io5";

const instance = axios.create({
    baseURL: 'https://rpicaoezki.execute-api.us-east-1.amazonaws.com/dev',
});

const instanceSave = axios.create({
    baseURL: 'https://3hg1h9mhxe.execute-api.us-east-1.amazonaws.com/dev',
});

function RecipePageContent() {
    const searchParams = useSearchParams();
    const from = searchParams.get("from");
    const router = useRouter();

    const recipeID = searchParams.get("recipeID");
    const recipeName = searchParams.get("recipeName") || "";
    const recipeImage = searchParams.get("recipeImage") || "";
    const source = searchParams.get("source") || "";
    const userId = searchParams.get("userId") || "";


    // Parse arrays
    const usedIngredients = JSON.parse(searchParams.get("usedIngredients") || "[]");
    const missedIngredients = JSON.parse(searchParams.get("missedIngredients") || "[]");

    const [instruction, setInstruction] = useState<APIRecipeInstruction | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loading, setLoading] = useState(false);
    const [, forceRedraw] = useState(0);

    const andRefreshDisplay = () => forceRedraw(prev => prev + 1);

    useEffect(() => {
        if (!recipeID) return;

        const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours
        const cached = localStorage.getItem(`recipe_${recipeID}`);

        if (cached) {
            try {
                console.log("Loaded instructions from cache");
                const parsed = JSON.parse(cached);

                if (Date.now() - parsed.timestamp < CACHE_DURATION) {
                    const apiInstruction = new APIRecipeInstruction(
                        parsed.data.id,
                        parsed.data.title,
                        parsed.data.image,
                        parsed.data.readyInMinutes,
                        parsed.data.servings,
                        parsed.data.summary,
                        parsed.data.instructions,
                        parsed.data.steps ?? []
                    );
                    setInstruction(apiInstruction);
                    setIsLoading(false);
                    return;
                }
            } catch (e) {
                console.error("Failed to parse cached recipe", e);
            }
        }

        // Fetch from API
        instance.post('/getInstructions', { recipeId: recipeID })
            .then(response => {
                console.log("Raw response:", response.data);
                const data = response.data;

                const apiInstruction = new APIRecipeInstruction(
                    data.id,
                    data.title,
                    data.image,
                    data.readyInMinutes,
                    data.servings,
                    data.summary,
                    data.instructions,
                    data.steps ?? []
                );

                setInstruction(apiInstruction);
                setIsLoading(false);

                // Save to cache
                localStorage.setItem(`recipe_${recipeID}`, JSON.stringify({
                    timestamp: Date.now(),
                    data: data
                }));
                console.log("Instructions loaded from API");
            })
            .catch(err => {
                console.error("API error:", err);
            });

    }, [recipeID, searchParams]);

    if (isLoading) return <div>Loading Recipe Instructions...</div>;
    if (!instruction) return <div>Recipe not found.</div>;

    const handleBack = () => {
        if (from === "FoodRecipeTab") {
            router.push(`/Service/Food?userId=${localStorage.getItem("userId")}&tab=Recipe`);
        } else if (from === "RelativeRecipe") {
            router.push(`/Service/RelativeRecipe?userId=${localStorage.getItem("userId")}`);
        } else {
            router.back();
        }
    };


    // SAVE BUTTON HANDLER
    const handleSave = async () => {
        setLoading(true);

        try {
            const response = await instanceSave.post('/saveRecipe', {
                userId,
                recipeId: recipeID,
                title: recipeName,
                image: recipeImage,
                usedIngredients,
                missedIngredients,
                source,
                instructions: instruction.steps,
                readyInMinutes: instruction.readyInMinutes,
                servings: instruction.servings,
                summary: instruction.summary
            });

            if (response.status === 200) {
                alert(`${recipeName} has been saved to My Meal List.`);
                andRefreshDisplay();
            }
        } catch (error) {
            console.error(error);
            alert('Error saving recipe');
        }

        setLoading(false);
    };

    return (
        <div className="bg-amber-50 min-h-screen w-full flex flex-col items-center gap-6">

            {/* Back Button */}
            <div className="w-full max-w-4xl flex">
                <button
                    className="flex items-center gap-2 bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded w-fit"
                    onClick={handleBack}
                >
                    <IoChevronBackCircleOutline className="text-xl" />
                    Back to Recipe List
                </button>
            </div>

            {/* Recipe Content */}
            <div className="bg-white shadow-lg rounded-lg p-6 max-w-4xl w-full">

                {/* Title */}
                <h1 className="text-3xl font-bold text-amber-900 mb-4">
                    {instruction.title}
                </h1>

                {/* Image */}
                <div className="w-full flex justify-center mb-6">
                    <Image
                        src={instruction.image}
                        alt={instruction.title}
                        width={500}
                        height={350}
                        className="rounded-lg object-cover"
                    />
                </div>

                {/* Meta Info */}
                <div className="flex gap-6 mb-6 text-gray-700">
                    <p><span className="font-semibold">Ready in:</span> {instruction.readyInMinutes} minutes</p>
                    <p><span className="font-semibold">Servings:</span> {instruction.servings}</p>
                </div>

                {/* Ingredients */}
                <div className="flex gap-6 mb-6 text-gray-700">
                    <p>
                        <span className="font-semibold">Ingredients:</span>{" "}
                        {usedIngredients.join(", ")}
                        {missedIngredients.length > 0 && (
                            <> | Missing: {missedIngredients.join(", ")}</>
                        )}
                    </p>
                </div>

                {/* Summary */}
                <div className="mb-8">
                    <h2 className="text-xl font-semibold text-amber-800 mb-2">Summary</h2>
                    <div
                        className="text-gray-700 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: instruction.summary }}
                    />
                </div>

                {/* Steps */}
                <div>
                    <h2 className="text-xl font-semibold text-amber-800 mb-3">Steps</h2>

                    <ol className="list-decimal pl-5 space-y-3 text-gray-800">
                        {instruction.steps
                            .flatMap(stepString =>
                                stepString
                                    .split('.')
                                    .map(s => s.trim())
                                    .filter(s => s.length > 0)
                            )
                            .map((sentence, index) => (
                                <li key={index} className="leading-relaxed">
                                    {sentence}.
                                </li>
                            ))}
                    </ol>
                </div>

                {/* Save Button */}
                <div>
                    <button
                        className="bg-amber-950 hover:bg-amber-500 text-white px-4 py-2 rounded-md w-full mt-4"
                        onClick={handleSave}
                    >
                        {loading ? "Saving..." : "+ Save to My Meal List"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function RecipePage() {
    return (
        <Suspense fallback={<div>Loading Recipe Page...</div>}>
            <RecipePageContent />
        </Suspense>
    );
}
