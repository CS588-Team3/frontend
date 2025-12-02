import React, { useState, useEffect } from 'react';

import { RiDeleteBin5Fill } from "react-icons/ri";
import { Meal } from "@/model"
import Link from 'next/link';
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://ootq4q8t9d.execute-api.us-east-1.amazonaws.com/dev',
});


const instanceDelete = axios.create({
    baseURL: 'https://2zczpbvusf.execute-api.us-east-1.amazonaws.com/dev',
});

export default function MealTable({ userId }: { userId: string }) {
    const [meal, setMeal] = useState<Meal[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [redraw, forceRedraw] = React.useState(0);
    const andRefreshDisplay = () => {
        forceRedraw(redraw + 1)
    }

    //Obtain meal items
    
    useEffect(() => {
        const userid = userId || localStorage.getItem("userId");
        if (!userid) return;

        console.log("Fetching meal for userId:", userid);


        instance.post('/listMeals', { userId: userid })
            .then(response => {
                // check  response format
                console.log("Raw response:", response.data);

                const data = response.data;
                const meals = data.body?.meals || data.meals || [];

                const meallist: Array<Meal> = []
                for (const item of meals) {
                    meallist.push(new Meal(
                        item.title,
                        item.readyInMinutes,
                        item.servings,
                        item.id.toString(),
                        item.recipeId.toString(),
                    ))
                }
                setMeal(meallist);
                setIsLoading(false);
            })
            .catch(err => console.log(err));

    }, [userId, redraw]);

    //if "not yet set" then simply show "Loading..."

    if (isLoading) {
        return <div >Loading Meal List...</div>;
    }
    if (!isLoading && meal.length === 0) {
        return <div >No meal added yet.</div>;
    }

    const handleDelete = async (id: number, mealName: string) => {
        try {
            const response = await instanceDelete.post('/deleteMeal', {
                userId: userId,
                id: id
            });

            if (response.status === 200) {
                alert(mealName + ' has been removed.');
                andRefreshDisplay()
            }
        } catch (error) {
            console.error(error);
            alert('Error delete meal');
        }
    };


    // Return ingredient-table
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="bg-amber-200">
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Meal Title
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Ready In Minutes
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Servings
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">

                    </th>
                </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
                {meal.map(meal => (
                    <tr key={meal.id}>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {meal.title}
                        </td>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {meal.readyInMinutes}
                        </td>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {meal.servings}
                        </td>
                        
                        <td className="px-4 py-3 text-gray-800">
                            <div className="flex items-center justify-center gap-10">
                                <Link
                                    href={`/Service/MyRecipe?mealID=${meal.id}`}
                                    className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded"
                                >
                                    View Recipe
                                </Link>
                                <button className="text-2xl text-amber-950 hover:text-amber-500"
                                    onClick={() => handleDelete(meal.id, meal.title)}
                                    >
                                    <RiDeleteBin5Fill />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}</tbody>
        </table>
    )
}