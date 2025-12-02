'use client';
import React, { useState, useEffect, Suspense } from 'react';
import { DBRecipeInstruction } from "@/model";
import axios from "axios";
import { useSearchParams, useRouter } from "next/navigation";
import { IoChevronBackCircleOutline } from "react-icons/io5";

const instance = axios.create({
    baseURL: 'https://3gi63x6yl4.execute-api.us-east-1.amazonaws.com/dev',
});


function MyRecipePageContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const mealID = searchParams.get("mealID");

    const [instruction, setInstruction] = useState<DBRecipeInstruction | null>(null);
    const [isLoading, setIsLoading] = useState(true);



   

    useEffect(() => {

        // Fetch from DB
        instance.post('/getMealsDetail', { id: mealID })
            .then(response => {
                console.log("Raw response:", response.data);
                const data = response.data.recipe;

                const dbInstruction = new DBRecipeInstruction(
                    data.id,
                    data.userId,
                    data.recipeId,
                    data.title,
                    data.image,
                    data.readyInMinutes,
                    data.servings,
                    data.summary,
                    data.instructions ?? [],
                    data.usedIngredients ?? [],
                    data.missedIngredients ?? [],
                    data.source
                );

                setInstruction(dbInstruction);
                setIsLoading(false);

                console.log("Instructions loaded from Database");
            })
            .catch(err => {
                console.error("API error:", err);
            });

    }, [mealID, searchParams]);

    if (isLoading) return <div>Loading Recipe Instructions...</div>;
    if (!instruction) return <div>Recipe not found.</div>;

    const handleBack = () => {

        router.push(`/Service/Food?userId=${localStorage.getItem("userId")}&tab=Meal`);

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

                {/* Meta Info */}
                <div className="flex gap-6 mb-6 text-gray-700">
                    <p><span className="font-semibold">Ready in:</span> {instruction.readyInMinutes} minutes</p>
                    <p><span className="font-semibold">Servings:</span> {instruction.servings}</p>
                </div>

                {/* Ingredients */}
                <div className="flex gap-6 mb-6 text-gray-700">
                    <p>
                        <span className="font-semibold">Ingredients:</span>{" "}
                        {instruction.usedIngredients.join(", ")}
                        {instruction.missedIngredients.length > 0 && (
                            <> | Missing: {instruction.missedIngredients.join(", ")}</>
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
                        {instruction.instructions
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

            </div>
        </div>
    );
}

export default function MyRecipePage() {
    return (
        <Suspense fallback={<div>Loading MyRecipe Page...</div>}>
            <MyRecipePageContent />
        </Suspense>
    );
}
