import React, { useState } from 'react';
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin5Fill } from "react-icons/ri";
import Link from 'next/link';

export default function IngredientTable() {
    const [isLoading, setIsLoading] = useState(true);
    // if "not yet set" then simply show "Loading..."

    // if (isLoading) {
    //     return <div >Loading Ingredients...</div>;
    // }
    // if (!isLoading && ingredient.length === 0) {
    //     return <div >No ingredient added yet.</div>;
    // }

    // Return ingredient-table
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr className="bg-amber-200">
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Name
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Expiration Date
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">
                        Quantity
                    </th>
                    <th className="px-4 py-3 border-b text-left text-sm font-semibold text-gray-700">

                    </th>
                </tr>
            </thead>
            {/* Below tbody will be replaced once connect to RDS */}
            <tbody className="divide-y divide-gray-200">
                <tr >
                    <td className="px-4 py-3 text-gray-800">Tomato</td>
                    <td className="px-4 py-3 text-gray-800">08-12-2025</td>
                    <td className="px-4 py-3 text-gray-800">2</td>
                    <td className="px-4 py-3 text-gray-800">
                        <div className="flex items-center justify-center gap-10">
                            <button className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded">
                                View Recipe
                            </button>
                            <Link href="/user/editFood" className="text-2xl text-amber-950 hover:text-amber-500">
                                <FaEdit />
                            </Link>
                            <button className="text-2xl text-amber-950 hover:text-amber-500">
                                <RiDeleteBin5Fill />
                            </button>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td className="px-4 py-3 text-gray-800">Onion</td>
                    <td className="px-4 py-3 text-gray-800">08-20-2025</td>
                    <td className="px-4 py-3 text-gray-800">1</td>
                    <td className="px-4 py-3 text-gray-800">
                        <div className="flex items-center justify-center gap-10">
                            <button className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded">
                                View Recipe
                            </button>
                            <Link href="/user/editFood" className="text-2xl text-amber-950 hover:text-amber-500">
                                <FaEdit />
                            </Link>
                            <button className="text-2xl text-amber-950 hover:text-amber-500">
                                <RiDeleteBin5Fill />
                            </button>
                        </div>
                    </td>
                </tr>
            </tbody>
            {/* <tbody>
                    {ingredient.map(ingredient => (
                        <tr key={item.itemID}>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {item.itemID}
                            </td>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {'inactive'}
                            </td>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {item.itemName}
                            </td>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {item.itemDescription}
                            </td>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm truncate max-w-[200px]">
                                <img
                                    src={item.itemImage}
                                    alt="Item"
                                    className="max-w-full h-auto"
                                    style={{ maxHeight: '100px', objectFit: 'contain' }} // Optional styling to control image size
                                />
                            </td>

                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {"$" + item.initialPrice}
                            </td>
                            <td className="px-2 py-2 border border-gray-200 bg-white text-sm">
                                {item.auctionLength}
                            </td>
                            <td>
                                <Link href={`/seller/edit_item?itemID=${item.itemID}`}>
                                    <button className='text-white px-1 py-2 rounded ml-2 mr-1 mt-1 mb-1 bg-blue-700  hover:bg-blue-950' >Edit</button>
                                </Link>
                                <button className='text-white px-1 py-2 rounded ml-2 mr-1 mt-1 mb-1 bg-blue-700  hover:bg-blue-950' onClick={() => PublishItem(item.itemID)}>Publish</button>
                                <button className='text-white px-1 py-2 rounded ml-2 mr-1 mt-1 mb-1 bg-blue-700  hover:bg-blue-950' onClick={() => RemoveItem(item.itemID)}>Remove</button>
                                <button className='text-white px-1 py-2 rounded ml-2 mr-1 mt-1 mb-1 bg-blue-700  hover:bg-blue-950' onClick={() => ArchiveItem(item.itemID)}>Archive</button>
                            </td>
                        </tr>
                    ))}</tbody> */}
        </table>
    )
}