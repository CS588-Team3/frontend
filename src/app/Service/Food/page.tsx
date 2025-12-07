'use client';
import Link from 'next/link';
import React, { useState, useEffect, Suspense } from 'react';
import IngredientTable from '../../Components/IngredientTable';
import RecipeTable from '../../Components/RecipeTable';
import MealTable from '../../Components/MealTable';
import Header from '@/app/Components/Header';
import AIRecipePage from '../../Components/AIRecipePage';
import { useSearchParams } from 'next/navigation';

function FoodPageContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState('Food');
  const [userId, setUserId] = useState('');

  useEffect(() => {
    /*** */
    const stored = localStorage.getItem("userId");
    if (stored) setUserId(stored);
    const tabParam = searchParams.get("tab");
    if (tabParam) setActiveTab(tabParam);
  }, [searchParams]);



  const renderContent = () => {
    if (!userId)
      return <div className="text-gray-500 text-center py-10">Loading...</div>;

    switch (activeTab) {
      case 'Food':
        return <IngredientTable userId={userId} />;
      case 'Recipe':
        return <RecipeTable userId={userId} />;
      case 'AIRecipe':
        return <AIRecipePage userId={userId} />;
      case 'Meal':
        return <MealTable userId={userId} />;
      default:
        return null;
    }
  };
  const navItems = [
    { name: 'Food', label: 'My Food List' },
    { name: 'Recipe', label: 'Recipe Recommendations' },
    { name: 'AIRecipe', label: 'Generate Recipe with AI' },
    { name: 'Meal', label: 'Saved Meals' },
  ];


  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      {/* --- Header --- */}
      <Header />

      <div className="flex flex-1">
        {/* --- Sidebar --- */}
        <aside className="w-64 bg-white border-r border-gray-200 shadow-md flex flex-col sticky top-0 h-screen">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-amber-700  tracking-tight">
              Dashboard
            </h2>
          </div>

          <nav className="flex flex-col p-4 gap-2 mt-4">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveTab(item.name)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 font-medium transition-all duration-200 text-left w-full ${activeTab === item.name
                  ? 'bg-amber-100 text-amber-800 border-l-4 border-amber-500 shadow-inner'
                  : 'hover:bg-gray-50 hover:translate-x-1 hover:text-amber-700'
                  }`}
              >
                <span>{item.label}</span>

              </button>
            ))}
          </nav>
        </aside>

        {/* --- Main Content --- */}
        <main className="flex-1 flex justify-center items-start p-10 overflow-y-auto">
          <div className="w-full max-w-4xl bg-white shadow-lg rounded-2xl p-8 border border-gray-100">

            {/* --- Page Title and Action Button --- */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                {activeTab === 'Food'
                  ? 'My Food List'
                  : activeTab === 'Recipe'
                    ? 'Recipe Recommendations'
                    : activeTab === 'AIRecipe'
                      ? 'Generate AI Recipes'
                      : 'My Meal List'}
              </h3>

              {activeTab === 'Food' && (
                <Link
                  href={`/Service/Food/addFood?userId=${userId}`}
                  className="bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded"
                >
                  + Add Food
                </Link>
              )}
            </div>

            {/* --- Dynamic Table --- */}
            <div className="overflow-x-auto rounded-lg bg-transparent">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function FoodPage() {
  return (
    <Suspense fallback={<div>Loading Food Page...</div>}>
      <FoodPageContent />
    </Suspense>
  );
}
