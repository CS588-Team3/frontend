'use client'                     // NEED THIS to be able to embed HTML in TSX file
import Link from 'next/link';
import React from 'react';
//import { useState, useEffect } from 'react';
import { IoChevronBackCircleOutline } from "react-icons/io5";

export default function HomePage() {

    return (

        <div className="bg-amber-50 min-h-screen py-10 flex flex-col items-center gap-6">
            {/* Back button */}
            <div className="w-full max-w-4xl flex">
                <Link
                    href="/user"
                    className="flex items-center gap-2 bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded w-fit"
                >
                    <IoChevronBackCircleOutline className="text-xl" />
                    Back to Food List
                </Link>
            </div>

            {/* Add Food card */}
            {/* <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6"> */}

            {/* Place your form or content here */}

            <form className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Edit Food</h2>
                </div>
                <label>Name: </label>
                <input
                    type="text"
                    name="foodName"
                    placeholder="Food Name"
                    // value={formData.itemName}
                    // onChange={handleChange}
                    // required
                    className="border rounded-md p-2 w-full mb-4"
                />
                <label>Quantity: </label>
                <input
                    type="number"
                    name="qty"
                    placeholder="Quantity"
                    // value={formData.itemDescription}
                    // onChange={handleChange}
                    // required
                    min="0.1"
                    className="border rounded-md p-2 w-full mb-4"
                />
                <label>Unit: </label>
                <select
                    name="Unit"
                    // value={formData.Unit}
                    // onChange={handleChange}
                    className="border rounded-md p-2 w-full mb-4"
                >
                    <option value="">Select Unit</option>
                    <option value="kg">Kilogram (kg)</option>
                    <option value="g">Gram (g)</option>
                    <option value="lb">Pound (lb)</option>
                    <option value="oz">Ounce (oz)</option>
                    <option value="L">Liter (L)</option>
                    <option value="ml">Milliliter (ml)</option>
                    <option value="gal">Gallon (gal)</option>
                    <option value="qt">Quart (qt)</option>
                    <option value="pt">Pint (pt)</option>
                    <option value="fl oz">Fluid Ounce (fl oz)</option>
                    <option value="pcs">Pieces (pcs)</option>
                    <option value="ea">Each (ea.)</option>
                    <option value="box">Box</option>
                    <option value="can">Can</option>
                </select>
                {/* <input
                            type="text"
                            name="Unit"
                            placeholder="Unit"
                            // value={formData.initialPrice}
                            // onChange={handleChange}
                            // required
                            
                            className="border rounded-md p-2 w-full mb-4"
                        /> */}
                <label>Expiration Date: </label>
                <input
                    type="date"
                    name="expDate"
                    placeholder="Expiration Date"
                    // value={formData.auctionLength}
                    // onChange={handleChange}
                    // required
                    className="border rounded-md p-2 w-full mb-4"
                />

                <div className="flex space-x-4 mt-4">
                    <button type="submit" className="bg-amber-950 hover:bg-amber-500 text-white px-4 py-2 rounded-md w-full">
                        Submit
                    </button>

                </div>
            </form>
        </div>
        // </div>

    );
}

