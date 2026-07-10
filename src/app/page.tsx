"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Building2, Filter } from "lucide-react";
import { supabase } from "@/lib/supabase";
import BusinessCard from "@/components/business/BusinessCard";

export default function HomePage() {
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

  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    loadBusinesses();
  }, []);

  async function loadBusinesses() {
    const { data, error } = await supabase
      .from("businesses")
      .select("*")
      .order("id", { ascending: false });

        if (!error) {
  console.log(data);
  setBusinesses(data || []);
}

    setLoading(false);
  }

  const filtered = businesses.filter((business) => {
    const matchSearch =
      business.name.toLowerCase().includes(search.toLowerCase()) ||
      business.category.toLowerCase().includes(search.toLowerCase()) ||
      business.address.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === "All" ||
      business.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  return (
    <main className="space-y-10">

      {/* HERO */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-black via-zinc-900 to-black px-8 py-20 text-white"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b25,transparent_40%)]" />

        <div className="relative z-10 mx-auto max-w-5xl text-center">

          <span className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2 font-semibold text-black shadow-lg">
            ⭐ Trusted Local Business Directory
          </span>

          <h1 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
            Discover
            <br />

            <span className="text-amber-400">
              Local Businesses
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg text-zinc-300">
            Find restaurants, salons, grocery stores,
            bakeries, gyms, electronics shops,
            medical stores and much more near you.
          </p>

          {/* SEARCH */}

          <div className="mx-auto mt-12 max-w-3xl">

            <div className="flex items-center rounded-2xl bg-white px-5 py-4 shadow-2xl">

              <Search className="mr-4 text-zinc-400" size={22} />

              <input
                type="text"
                placeholder="Search businesses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-lg text-black outline-none placeholder:text-zinc-400"
              />

            </div>

          </div>

        </div>

      </motion.section>

      {/* Categories */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">

          <h2 className="flex items-center gap-3 text-3xl font-bold">
            <Filter className="text-amber-500" />
            Browse Categories
          </h2>

          <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-700 dark:bg-amber-500/20 dark:text-amber-400">
            {categories.length - 1} Categories
          </span>

        </div>

        <div className="flex flex-wrap gap-3">

          {categories.map((category) => {

            const active = selectedCategory === category;

            return (
              <motion.button
                key={category}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-5 py-3 font-semibold transition-all duration-300 ${
                  active
                    ? "bg-amber-500 text-black shadow-lg"
                    : "border border-zinc-200 bg-white hover:border-amber-500 hover:bg-amber-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
                }`}
              >
                {category}
              </motion.button>
            );

          })}

        </div>

      </motion.section>

      {/* Statistics */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid gap-6 md:grid-cols-3"
      >

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-black">
            <Building2 size={28} />
          </div>

          <h3 className="text-4xl font-black">
            {businesses.length}
          </h3>

          <p className="mt-2 text-zinc-500">
            Total Businesses
          </p>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <div className="mb-4 text-4xl">
            🔍
          </div>

          <h3 className="text-4xl font-black">
            {filtered.length}
          </h3>

          <p className="mt-2 text-zinc-500">
            Search Results
          </p>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <button
            onClick={() => {
              setSearch("");
              setSelectedCategory("All");
            }}
            className="w-full rounded-2xl bg-amber-500 py-4 font-bold text-black transition hover:bg-amber-600"
          >
            Clear Filters
          </button>

          <p className="mt-4 text-center text-sm text-zinc-500">
            Reset search & category
          </p>

        </div>

      </motion.section>

      {/* Businesses */}

      <section className="space-y-8">

        <div className="flex items-center justify-between">

          <h2 className="text-3xl font-bold">
            Featured Businesses
          </h2>

          <span className="text-zinc-500">
            {filtered.length} found
          </span>

        </div>

        {loading ? (

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

            {Array.from({ length: 6 }).map((_, index) => (

              <div
                key={index}
                className="animate-pulse rounded-3xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="h-52 rounded-2xl bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-6 h-6 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-4 h-4 w-full rounded bg-zinc-200 dark:bg-zinc-800" />

                <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
              </div>

            ))}

          </div>

        ) : 
        
        filtered.length === 0 ? (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-3xl border border-zinc-200 bg-white p-16 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-amber-100 text-5xl dark:bg-amber-500/20">
              🔍
            </div>

            <h2 className="mt-8 text-3xl font-bold">
              No Businesses Found
            </h2>

            <p className="mx-auto mt-4 max-w-md text-zinc-500">
              We couldn't find any businesses matching your search.
              Try changing the category or clearing the filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-8 rounded-2xl bg-amber-500 px-8 py-3 font-semibold text-black transition hover:bg-amber-600"
            >
              Clear Filters
            </button>

          </motion.div>

        ) : (

          <motion.div
            layout
            className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          >
            {filtered.map((business, index) => (

              <motion.div
                key={business.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.05,
                }}
              >
                <BusinessCard
                  id={business.id}
                  name={business.name}
                  category={business.category}
                  rating={Number(business.rating)}
                  address={business.address}
                  phone={business.phone}
                  image={business.image}
                />
              </motion.div>

            ))}
          </motion.div>

        )}

      </section>

      {/* Footer */}

      <footer className="mt-20 rounded-3xl border border-zinc-200 bg-white p-10 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

        <div className="mx-auto max-w-2xl">

          <h2 className="text-3xl font-bold text-amber-500">
            LocalConnect
          </h2>

          <p className="mt-4 text-zinc-500">
            Connecting people with trusted local businesses.
            Discover restaurants, salons, grocery stores,
            medical shops, gyms and more from one place.
          </p>

          <div className="mt-8 flex justify-center gap-6 text-sm text-zinc-500">

            <button className="hover:text-amber-500 transition">
              Privacy
            </button>

            <button className="hover:text-amber-500 transition">
              Terms
            </button>

            <button className="hover:text-amber-500 transition">
              Support
            </button>

          </div>

          <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">

            <p className="text-sm text-zinc-500">
              © 2026 LocalConnect. All rights reserved.
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}