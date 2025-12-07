import React, { useState, useEffect } from 'react';
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import { Food } from "@/model"
import Link from 'next/link';
import axios from "axios";

const instance = axios.create({
    baseURL: 'https://2npan3t75m.execute-api.us-east-1.amazonaws.com/dev',
});

const instance_Notification = axios.create({
    baseURL: 'https://66ypeoplob.execute-api.us-east-1.amazonaws.com/dev',
});

interface NotificationItem {
  id: number;                 // e.g., 31
  name: string;               // e.g., "Apple"
  category: string;           // e.g., "Fruit"
  quantity: number;           // e.g., 2.0
  unit: string | null;        // e.g., null
  expire_date: string;        // ISO string date, e.g., "2025-10-30"
  status: "expired" | "expiring soon"; // either "expired" or "expiring soon"
  days_left: number;          // e.g., -31
}

export default function IngredientTable({ userId }: { userId: string }) {
    const [food, setFood] = useState<Food[]>([]);
    const [statusMap, setStatusMap] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(true);
    const [redraw, forceRedraw] = React.useState(0);
    const andRefreshDisplay = () => {
        forceRedraw(redraw + 1)
    }

    useEffect(() => {
        const userid = userId || localStorage.getItem("userId");
        if (!userid) return;

        console.log("Fetching food for userId:", userid);

        instance.post('/foodHandler', { action: "list", userId: userid })
            .then(response => {
                console.log("Raw response:", response.data);

                const data = response.data;
                const foods = data.body?.foods || data.foods || [];

                const foodlist: Array<Food> = []
                for (const item of foods) {
                    foodlist.push(new Food(
                        item.id.toString(),
                        item.name,
                        item.category,
                        new Date(item.created_at),
                        new Date(item.expire_date),
                        item.quantity,
                        item.unit
                    ))
                }
                setFood(foodlist);
                setIsLoading(false);
            })
            .catch(err => console.log(err));

        // Fetch expiration status
        instance_Notification.post('/reminder', { userId: userid })
            .then(res => {
                const statusData = res.data.details;
                const map: Record<string, string> = {};

                // expired
                statusData?.expired?.forEach((item: NotificationItem) => {
                    map[item.id.toString()] = "expired";
                });

                // expiring soon
                statusData?.expiring_soon?.forEach((item: NotificationItem) => {
                    map[item.id.toString()] = "expiring_soon";
                });

                setStatusMap(map);
            })
            .catch(err => console.log("Notification fetch error:", err));

    }, [userId, redraw]);


    if (isLoading) {
        return <div >Loading Food List...</div>;
    }
    if (!isLoading && food.length === 0) {
        return <div >No food added yet.</div>;
    }

    const handleDelete = async (ingredientID: string, foodName: string) => {
        try {
            const response = await instance.post('/foodHandler', {
                action: "delete",
                userId: userId,
                id: ingredientID
            });

            if (response.status === 200) {
                alert(foodName + ' has been removed.');
                andRefreshDisplay()
                localStorage.setItem("foodUpdated", Date.now().toString());
                window.dispatchEvent(new Event("foodUpdated"));
            }
        } catch (error) {
            console.error(error);
            alert('Error delete food');
        }
    };


    // Return ingredient-table
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="bg-amber-200">
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Category
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Name
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Quantity
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Unit
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Expiration Date
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Expiration Status
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">

                    </th>
                </tr>
            </thead>

            <tbody className="divide-y divide-gray-200">
                {food.map(food => (
                    <tr key={food.ingredientID}>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.ingredientCategory}
                        </td>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.ingredientName}
                        </td>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.quantity}
                        </td>
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.qtyUnit}
                        </td>
                        {/* <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.expirationDate.toLocaleDateString()}
                        </td> */}
                        {/* <td
                            className={
                                `px-4 py-3 text-sm ` +
                                (statusMap[food.ingredientID] === "expired"
                                    ? "text-red-600 "
                                    : statusMap[food.ingredientID] === "expiring_soon"
                                        ? "text-orange-500 "
                                        : "text-gray-800"
                                )
                            }
                        > */}
                        <td className="px-4 py-3 text-gray-800 text-sm">
                            {food.expirationDate.toLocaleDateString()}
                        </td>
                        <td
                            className={
                                `px-4 py-3 text-sm` +
                                (statusMap[food.ingredientID] === "expired"
                                    ? "text-red-600 "
                                    : statusMap[food.ingredientID] === "expiring_soon"
                                        ? "text-orange-500 "
                                        : "text-gray-800"
                                )
                            }
                        >
                            <div className="flex flex-col text-center">
                            {/* Status label */}
                            {statusMap[food.ingredientID] === "expired" && (
                                <span className="ml-2 text-red-600 font-semibold">Expired</span>
                            )}

                            {statusMap[food.ingredientID] === "expiring_soon" && (
                                <span className="ml-2 text-orange-500 font-semibold">Expiring soon</span>
                            )}

                            {statusMap[food.ingredientID] !== "expiring_soon" &&  statusMap[food.ingredientID] !== "expired" && (
                                <span className="ml-2 text-green-500 font-semibold">Good</span>
                            )}
                        </div>
                        </td>
                        
                        <td className="px-4 py-3 text-gray-800">
                            <div className="flex items-center justify-center gap-10">
                                <Link
                                    href={`/Service/RelativeRecipe?ingredientID=${food.ingredientID}&ingredientName=${encodeURIComponent(food.ingredientName)}&userId=${userId}`}
                                    className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded"
                                >
                                    View Recipe
                                </Link>
                                <Link
                                    href={`/Service/Food/editFood?ingredientID=${food.ingredientID}&ingredientCategory=${encodeURIComponent(food.ingredientCategory)}&ingredientName=${encodeURIComponent(food.ingredientName)}&quantity=${food.quantity}&qtyUnit=${encodeURIComponent(food.qtyUnit)}&expirationDate=${food.expirationDate.toISOString().split('T')[0]}`}
                                    className="text-2xl text-amber-950 hover:text-amber-500"
                                >
                                    <FaEdit />
                                </Link>
                                <button className="text-2xl text-amber-950 hover:text-amber-500"
                                    onClick={() => handleDelete(food.ingredientID, food.ingredientName)}>
                                    <RiDeleteBin5Fill />
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}</tbody>
        </table>

    )
}