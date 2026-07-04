"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/components/layout/Navbar";
import BusinessCard from "@/components/business/BusinessCard";

export default function Home() {
  // Categories
  const categories = [
    "All",
    "Sweet Shop",
    "Salon",
    "Medical Store",
    "Dairy",
    "Restaurant",
    "Grocery",
    "Bakery",
    "Gym",
    "Electronics",
    "Hardware Store",
  ];

  // States
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Load businesses from Supabase
  useEffect(() => {
    async function loadBusinesses() {
      const { data, error } = await supabase
        .from("businesses")
        .select("*")
        .order("id", { ascending: true });

      if (error) {
  console.error("Error loading businesses:", error);
} else {
  console.log("Businesses:", data);
  setBusinesses(data || []);
}
    }

    loadBusinesses();
  }, []);

  // Search + Category Filter
  const filteredBusinesses = businesses.filter((business) => {
    const matchesSearch =
      business.name.toLowerCase().includes(search.toLowerCase()) ||
      business.category.toLowerCase().includes(search.toLowerCase()) ||
      business.address.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      business.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gray-100">

        {/* Hero Section */}
        <section className="bg-blue-600 text-white py-16 text-center">
          <h1 className="text-5xl font-bold">🏪 LocalConnect</h1>

          <p className="mt-4 text-lg">
            Find and connect with trusted local businesses.
          </p>

          <input
            type="text"
            placeholder="🔍 Search shops, categories, locations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mt-8 w-full max-w-lg rounded-lg p-3 text-black"
          />
        </section>

        {/* Categories */}
        <section className="max-w-6xl mx-auto py-12 px-6">
          <h2 className="text-3xl font-bold mb-8">
            Categories
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <div
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-xl shadow-md p-6 text-center text-lg font-semibold transition ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-white hover:shadow-xl"
                }`}
              >
                {category}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Businesses */}
        <section className="max-w-6xl mx-auto py-12 px-6">
          <h2 className="text-3xl font-bold mb-8">
            Featured Businesses
          </h2>

          {filteredBusinesses.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-10 text-center">
              <h3 className="text-2xl font-bold">
                No businesses found
              </h3>

              <p className="text-gray-500 mt-3">
                Try another search or category.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBusinesses.map((business) => (
                <BusinessCard
                  key={business.id}
                  id={business.id}
                  name={business.name}
                  category={business.category}
                  rating={Number(business.rating)}
                  address={business.address}
                  phone={business.phone}
                   image={business.image}
                />
              ))}
            </div>
          )}
        </section>

      </main>
    </>
  );
}