'use client'                     // NEED THIS to be able to embed HTML in TSX file
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import IngredientTable from '../components/IngredientTable';

export default function HomePage() {

    return (

        <div className="flex items-start py-10 justify-center min-h-screen bg-amber-50">
            <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                        My Food List
                    </h2>
                    <Link href="/user/addFood" className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded">
                    
                        + Add Food
                    
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <IngredientTable />
                </div>

            </div>

        </div>





    );
}

