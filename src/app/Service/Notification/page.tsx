'use client';

import React, { useEffect, useState } from "react";
import { useRouter } from 'next/navigation';
import { IoChevronBackCircleOutline } from "react-icons/io5";
// import { HiMiniCalendarDateRange } from "react-icons/hi2";
import { RiDeleteBin5Fill } from "react-icons/ri";
import axios from "axios";

const notificationAPI = axios.create({
    baseURL: "https://66ypeoplob.execute-api.us-east-1.amazonaws.com/dev",
});

const instance = axios.create({
    baseURL: 'https://2npan3t75m.execute-api.us-east-1.amazonaws.com/dev',
});

interface FoodItem {
    id: number;
    name: string;
    category: string;
    expire_date: string;
    quantity: number;
    unit: string;
}

export default function NotificationPage() {
    const [expired, setExpired] = useState<FoodItem[]>([]);
    const [expiringSoon, setExpiringSoon] = useState<FoodItem[]>([]);
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    // const userId = localStorage.getItem("userId");
    const [redraw, forceRedraw] = React.useState(0);
    const andRefreshDisplay = () => {
        forceRedraw(redraw + 1)
    }


    useEffect(() => {
        const userId = localStorage.getItem("userId");
        if (!userId) return;
        setUserId(userId)

        const fetchNotifications = async () => {
            try {
                const response = await notificationAPI.post("/reminder", {
                    userId: userId,
                });

                const data = response.data;

                setExpired(data.details?.expired || []);
                setExpiringSoon(data.details?.expiring_soon || []);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching notifications:", err);
            }
        };

        fetchNotifications();
        
    }, [redraw]);

    if (loading) {
        return (
            <div className="p-6 text-center text-gray-600">Loading notifications...</div>
        );
    }

    const formatDate = (dateString: string) => {
        const d = new Date(dateString);
        return d.toLocaleDateString();
    };

    const handleDelete = async (ingredientID: string, foodName: string) => {
        if (!userId) return;
        try {
            const response = await instance.post('/foodHandler', {
                action: "delete",
                userId: userId,
                id: ingredientID
            });

            if (response.status === 200) {
                alert(foodName + ' has been removed.');
                andRefreshDisplay()
            }
        } catch (error) {
            console.error(error);
            alert('Error delete food');
        }
    };

    return (
        <div className="min-h-screen bg-amber-50 flex flex-col">
            <div className="flex flex-1">
                <main className="flex-1 flex flex-col justify-start items-center p-10 overflow-y-auto">
                    {/* Back Button */}
                    <div className="w-full max-w-4xl flex">
                        <button
                            className="flex items-center gap-2 bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded w-fit"
                            onClick={() =>
                                router.push(`/Service/Food?userId=${localStorage.getItem('userId')}&tab=Food`)
                            }
                        >
                            <IoChevronBackCircleOutline className="text-xl" />
                            Back to Dashboard
                        </button>
                    </div>
                    {/* Title of the Page */}
                    <div className="w-full max-w-4xl mt-10">
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">
                            Notifications:
                        </h2>


                        {/* EXPIRED */}

                        <section className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
                            <h2 className="text-xl font-semibold text-red-600 mb-2">
                                Expired Items ({expired.length})
                            </h2>

                            {expired.length === 0 ? (
                                <p className="text-gray-500">No expired items</p>
                            ) : (
                                <ul className="space-y-3">
                                    {expired.map((item) => (
                                        <li
                                            key={item.id}
                                            className="bg-red-50 border border-red-200 p-3 rounded-lg shadow-sm"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-bold text-red-700">{item.name}</div>
                                                    <div className="text-sm text-red-600">
                                                        Expiring on: {formatDate(item.expire_date)}
                                                    </div>
                                                    <div className="text-sm text-gray-700">
                                                        {item.quantity} {item.unit}
                                                    </div>
                                                </div>

                                                <button
                                                    className="text-2xl text-amber-950 hover:text-amber-500 mr-4"
                                                    onClick={() => handleDelete(item.id.toString(), item.name)}
                                                >
                                                    <RiDeleteBin5Fill />
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                  
                            )}
                        </section>

                        {/* EXPIRING SOON */}
                        <section className="mt-8 w-full max-w-4xl bg-white shadow-lg rounded-2xl p-8 border border-gray-100">
                            <h2 className="text-xl font-semibold text-orange-500 mb-2">
                                Expiring Soon ({expiringSoon.length})
                            </h2>

                            {expiringSoon.length === 0 ? (
                                <p className="text-gray-500">No expiring items</p>
                            ) : (
                                <ul className="space-y-3">
                                    {expiringSoon.map((item) => (
                                        <li
                                            key={item.id}
                                            className="bg-orange-50 border border-orange-200 p-3 rounded-lg shadow-sm"
                                        >
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-bold text-orange-700">{item.name}</div>
                                                    <div className="text-sm text-orange-600">
                                                        Expiring on: {formatDate(item.expire_date)}
                                                    </div>
                                                    <div className="text-sm text-gray-700">
                                                        {item.quantity} {item.unit}
                                                    </div>
                                                </div>

                                                <button
                                                    className="text-2xl text-amber-950 hover:text-amber-500 mr-4"
                                                    onClick={() => handleDelete(item.id.toString(), item.name)}
                                                >
                                                    <RiDeleteBin5Fill />
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>

                            )}
                        </section>
                    </div>
                </main>
            </div>
        </div>
    );
}
