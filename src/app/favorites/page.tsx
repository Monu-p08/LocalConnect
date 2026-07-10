"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Search } from "lucide-react";

import { supabase } from "@/lib/supabase";
import BusinessCard from "@/components/business/BusinessCard";

export default function FavoritesPage() {
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  async function loadFavorites() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data: favorites, error } = await supabase
      .from("favorites")
      .select("business_id")
      .eq("user_id", user.id);

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    if (!favorites || favorites.length === 0) {
      setBusinesses([]);
      setLoading(false);
      return;
    }

    const ids = favorites.map((f) => f.business_id);

    const { data: businessesData, error: businessError } = await supabase
      .from("businesses")
      .select("*")
      .in("id", ids);

    if (businessError) {
      console.error(businessError);
    } else {
      setBusinesses(businessesData || []);
    }

    setLoading(false);
  }

  if (loading) {
  return (
    <main className="space-y-8">

      <div className="h-56 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-96 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800"
          />
        ))}

      </div>

    </main>
  );
}

return (
  <main className="space-y-10">

    {/* Hero */}

    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-3xl bg-gradient-to-r from-black via-zinc-900 to-black p-10 text-white"
    >

      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <span className="rounded-full bg-amber-500 px-4 py-2 font-semibold text-black">
            Favorite Collection
          </span>

          <h1 className="mt-6 text-5xl font-black">
            My Favorites
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-zinc-300">
            All of your saved businesses in one place.
          </p>

        </div>

        <div className="rounded-3xl bg-white/10 p-8 text-center backdrop-blur">

          <Heart
            className="mx-auto mb-4 text-amber-500"
            size={48}
          />

          <h2 className="text-5xl font-black">
            {businesses.length}
          </h2>

          <p className="mt-2 text-zinc-300">
            Saved Businesses
          </p>

        </div>

      </div>

    </motion.section>

    {/* Search */}

    <div className="relative">

      <Search
        size={20}
        className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400"
      />

      <input
        placeholder="Search your favorites..."
        className="w-full rounded-2xl border border-zinc-200 bg-white py-4 pl-14 pr-5 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-900"
      />

    </div>

    {/* Grid */}

    {businesses.length === 0 ? (

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="rounded-3xl border border-zinc-200 bg-white p-16 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >

        <Heart
          size={70}
          className="mx-auto text-amber-500"
        />

        <h2 className="mt-6 text-3xl font-black">
          No Favorites Yet
        </h2>

        <p className="mt-4 text-zinc-500">
          Save businesses you love and they'll appear here.
        </p>

      </motion.div>

    ) : (

      <motion.div
        layout
        className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
      >

        {businesses.map((business) => (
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

      </motion.div>

    ) }

  </main>
  );
}
