'use client'
//import Link from 'next/link';
import React, { ChangeEvent, FormEvent, useState, useEffect, Suspense } from 'react';
import { IoChevronBackCircleOutline } from "react-icons/io5";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";

const instance = axios.create({
  baseURL: 'https://2npan3t75m.execute-api.us-east-1.amazonaws.com/dev',
});

function AddFoodPageContent() {

  const searchParams = useSearchParams();
  const [userId, setUserId] = useState<string | null>(null);
  const router = useRouter();

  const [formData, setFormData] = useState({
    category: "",
    name: "",
    quantity: 0,
    unit: "",
    expire_date: ""
  });

  useEffect(() => {
    const id = searchParams.get('userId');
    setUserId(id);
  }, [searchParams]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!userId) {
      alert("User ID not found");
      return;
    }

    try {
      const response = await instance.post('/foodHandler', {
        action: "add",
        userId: userId,
        name: formData.name,
        category: formData.category,
        quantity: formData.quantity,
        unit: formData.unit,
        expire_date: formData.expire_date,
      });

      if (response.status === 200) {
        alert('Food added successfully!');
        setFormData({ category: "", name: "", quantity: 0, unit: "", expire_date: "" });
        router.refresh(); // or redirect to food list page
      } else {
        throw new Error('Failed to add food');
      }
    } catch (error) {
      console.error(error);
      alert('Error adding food');
    }
  };

  return (
    <div className="bg-amber-50 min-h-screen py-10 flex flex-col items-center gap-6">
      <div className="w-full max-w-4xl flex">
        <button
          className="flex items-center gap-2 bg-amber-950 hover:bg-amber-500 text-white px-3 py-1 rounded w-fit"
          onClick={() =>
                        router.push(`/Service/Food?userId=${localStorage.getItem('userId')}&tab=Food`)
                    }
        >
          <IoChevronBackCircleOutline className="text-xl" />
          Back to Food List
        </button>
      </div>

      <form onSubmit={handleSubmit} className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Add Food</h2>

        <label>Category:</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="border rounded-md p-2 w-full mb-4"
          required
        >
          <option value="">Select Category</option>
          <option value="Fruit">Fruit</option>
          <option value="Vegetable">Vegetable</option>
          <option value="Meat">Meat</option>
          <option value="Seafood">Seafood</option>
        </select>

        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Food Name"
          className="border rounded-md p-2 w-full mb-4"
          required
        />

        <label>Quantity:</label>
        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="Quantity"
          min="0.01"
          step="any"
          className="border rounded-md p-2 w-full mb-4"
          required
        />

        <label>Unit:</label>
        <select
          name="unit"
          value={formData.unit}
          onChange={handleChange}
          className="border rounded-md p-2 w-full mb-4"
          required
        >
          <option value="">Select Unit</option>
          <option value="kg">Kilogram (kg)</option>
          <option value="g">Gram (g)</option>
          <option value="lb">Pound (lb)</option>
          <option value="oz">Ounce (oz)</option>
          <option value="L">Liter (L)</option>
          <option value="ml">Milliliter (ml)</option>
          <option value="pcs">Pieces (pcs)</option>
          <option value="ea">Each (ea.)</option>
        </select>

        <label>Expiration Date:</label>
        <input
          type="date"
          name="expire_date"
          value={formData.expire_date}
          onChange={handleChange}
          className="border rounded-md p-2 w-full mb-4"
          required
        />

        <button
          type="submit"
          className="bg-amber-950 hover:bg-amber-500 text-white px-4 py-2 rounded-md w-full mt-4"
        >
          Add Food
        </button>
      </form>
    </div>
  );
}

export default function AddFoodPage() {
  return (
    <Suspense fallback={<div>Loading Food Page...</div>}>
      <AddFoodPageContent />
    </Suspense>
  );
}

