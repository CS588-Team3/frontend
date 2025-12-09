import React, { useState, useEffect } from 'react';
import { AIRecipe, Food } from "@/model";
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://v51vfi8e9h.execute-api.us-east-1.amazonaws.com/dev',
});
const instanceFood = axios.create({
    baseURL: 'https://2npan3t75m.execute-api.us-east-1.amazonaws.com/dev',
});
const instanceSave = axios.create({
    baseURL: 'https://3hg1h9mhxe.execute-api.us-east-1.amazonaws.com/dev',
});


interface AIRecipePageProps {
    userId: string;
}
interface FoodAPI {
    id: number | string;
    name: string;
    category: string;
    created_at: string;
    expire_date: string;
    quantity: number;
    unit: string;
}
interface AIRecipeAPI {
    recipeId: number;
    title: string;
    summary: string;
    readyInMinutes: number;
    servings: number;
    instructions: string[];
    ingredients: string[];
    missedIngredients: string[];
    source: string;
}

export default function AIRecipePage({ userId }: AIRecipePageProps) {
    const [food, setFood] = useState<Food[]>([]);
    const [recipe, setRecipe] = useState<AIRecipe[]>([]);
    const [isLoadingFood, setIsLoadingFood] = useState(true);
    const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [, forceRedraw] = useState(0);

    const andRefreshDisplay = () => forceRedraw(prev => prev + 1);

    const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);

    // ============ FETCH USER FOOD =============
    useEffect(() => {
        const uid = userId || localStorage.getItem("userId");
        if (!uid) return;

        instanceFood.post('/foodHandler', { action: "list", userId: uid })
            .then(response => {
                const data = response.data;
                const foods = data.body?.foods || data.foods || [];

                const foodList: Food[] = foods.map((item: FoodAPI) => {
                    return new Food(
                        item.id.toString(),
                        item.name,
                        item.category,
                        new Date(item.created_at),
                        new Date(item.expire_date),
                        item.quantity,
                        item.unit
                    );
                });
                setFood(foodList);
                setIsLoadingFood(false);
            })
            .catch(err => {
                console.error("Food load error:", err);
                setIsLoadingFood(false);
            });
    }, [userId]);

    // ============ GENERATE AI RECIPES ============
    const handleAIGenerateRecipe = async () => {
        const uid = userId || localStorage.getItem("userId");
        if (!uid) return;

        setIsLoadingRecipe(true);

        try {
            const response = await instance.post('/generateAIRecipe', {
                userId: uid,
                ingredients: selectedIngredients
            });
            const recipesData = response.data.recipes || [];
            const list: AIRecipe[] = recipesData.map((item: AIRecipeAPI) =>
                new AIRecipe(
                    item.recipeId,
                    item.title,
                    item.summary,
                    item.readyInMinutes,
                    item.servings,
                    item.ingredients,
                    item.instructions,
                    item.missedIngredients,
                    item.source
                )
            );
            setRecipe(list);
        } catch (error) {
            console.error("AI Recipe Error:", error);
        }
        setIsLoadingRecipe(false);
    };

    const handleSave = async (r: AIRecipe) => {
        setLoading(true);
        try {
            const response = await instanceSave.post('/saveRecipe', {
                userId,
                recipeId: r.recipeId,
                title: r.title,
                usedIngredients: r.ingredients,
                missedIngredients: r.missedIngredients,
                source: r.source,
                instructions: r.instructions,
                readyInMinutes: r.readyInMinutes,
                servings: r.servings,
                summary: r.summary
            });
            if (response.status === 200) {
                alert(`${r.title} has been saved to My Meal List.`);
                andRefreshDisplay();
            }
        } catch (err) {
            console.error(err);
            alert('Error saving recipe');
        }
        setLoading(false);
    };

    // ============ LOADING STATES ============
    if (isLoadingFood) {
        return <div className="p-4">Loading Food List...</div>;
    }
    if (!isLoadingFood && food.length === 0) {
        return <div className="p-4">No food added yet.</div>;
    }

    return (
        <div className="p-6">
            {/* INGREDIENT SELECTION */}
            <h2 className="text-xl font-semibold mb-3">Select Ingredients:</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
                {food.map((f) => (
                    <label
                        key={f.ingredientID}
                        className="flex items-center gap-2 p-2 bg-white rounded shadow cursor-pointer hover:bg-gray-100"
                    >
                        <input
                            type="checkbox"
                            value={f.ingredientName}
                            checked={selectedIngredients.includes(f.ingredientName)}
                            onChange={(e) => {
                                const value = e.target.value;
                                setSelectedIngredients(prev =>
                                    prev.includes(value)
                                        ? prev.filter(item => item !== value)
                                        : [...prev, value]
                                );
                            }}
                        />
                        <span className="font-medium">{f.ingredientName}</span>
                    </label>
                ))}
            </div>
            {/* GENERATE BUTTON */}
            <button
                className="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 disabled:bg-gray-400"
                onClick={handleAIGenerateRecipe}
                disabled={selectedIngredients.length === 0 || isLoadingRecipe}
            >
                {isLoadingRecipe ? "AI is generating recipes, please wait for a few moment..." : "Generate AI Recipe"}
            </button>
            {/* GENERATED RECIPES */}
            {recipe.length > 0 && (
                <div className="mt-10">
                    <h2 className="text-xl font-semibold mb-4">Generated Recipe:</h2>

                    <div >
                        {recipe.map((r) => (
                            <div key={r.recipeId} className="p-4 bg-white shadow rounded">
                                {/* Title */}
                                <h1 className="text-3xl font-bold text-amber-900 mb-4">
                                    {r.title}
                                </h1>
                                {/* Meta Info */}
                                <div className="flex gap-6 mb-6 text-gray-700">
                                    <p><span className="font-semibold">Ready in:</span> {r.readyInMinutes} minutes</p>
                                    <p><span className="font-semibold">Servings:</span> {r.servings}</p>

                                </div>
                                {/* Summary */}
                                <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-amber-800 mb-2">Summary</h2>
                                    <div
                                        className="text-gray-700 leading-relaxed"
                                        dangerouslySetInnerHTML={{ __html: r.summary }}
                                    />
                                </div>
                                {/* Steps */}
                                <div>
                                    <h2 className="text-xl font-semibold text-amber-800 mb-3">Steps</h2>

                                    <ol className="list-decimal pl-5 space-y-3 text-gray-800">
                                        {r.instructions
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
                                        onClick={() => handleSave(r)}
                                    >
                                        {loading ? "Saving..." : "+ Save to My Meal List"}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}