"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { motion } from "framer-motion";

import {
  Building2,
  Heart,
  Star,
  User,
  Plus,
  Store,
  ArrowRight,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

type CategoryData = {
  category: string;
  total: number;
};

export default function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");

  const [businessCount, setBusinessCount] = useState(0);
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  const [categoryData, setCategoryData] = useState<CategoryData[]>([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    setEmail(user.email || "");

    const { count: businesses } = await supabase
      .from("businesses")
      .select("*", {
        head: true,
        count: "exact",
      })
      .eq("owner_id", user.id);

    setBusinessCount(businesses || 0);

    const { count: favorites } = await supabase
      .from("favorites")
      .select("*", {
        head: true,
        count: "exact",
      })
      .eq("user_id", user.id);

    setFavoriteCount(favorites || 0);

    const { data: myBusinesses } = await supabase
      .from("businesses")
      .select("id")
      .eq("owner_id", user.id);

    if (myBusinesses?.length) {
      const ids = myBusinesses.map((b) => b.id);

      const { count: reviews } = await supabase
        .from("reviews")
        .select("*", {
          head: true,
          count: "exact",
        })
        .in("business_id", ids);

      setReviewCount(reviews || 0);
    }

    const { data: allBusinesses } = await supabase
      .from("businesses")
      .select("category");

    if (allBusinesses) {
      const grouped = allBusinesses.reduce(
        (acc: Record<string, number>, item) => {
          acc[item.category] = (acc[item.category] || 0) + 1;
          return acc;
        },
        {}
      );

      setCategoryData(
        Object.entries(grouped).map(([category, total]) => ({
          category,
          total,
        }))
      );
    }

    setLoading(false);
  }

  const stats = [
    {
      title: "Businesses",
      value: businessCount,
      icon: Building2,
      color: "bg-amber-500",
    },
    {
      title: "Favorites",
      value: favoriteCount,
      icon: Heart,
      color: "bg-red-500",
    },
    {
      title: "Reviews",
      value: reviewCount,
      icon: Star,
      color: "bg-yellow-500",
    },
    {
      title: "Profile",
      value: email.split("@")[0] || "User",
      icon: User,
      color: "bg-blue-500",
    },
  ];

    if (loading) {
    return (
      <main className="space-y-8">

        <div className="h-52 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-36 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800"
            />
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="h-80 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-80 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />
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
        transition={{ duration: 0.45 }}
        className="overflow-hidden rounded-3xl bg-gradient-to-r from-black via-zinc-900 to-black p-10 text-white"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

          <div>

            <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black">
              Dashboard
            </span>

            <h1 className="mt-6 text-5xl font-black">
              Welcome Back 👋
            </h1>

            <p className="mt-4 text-lg text-zinc-300">
              {email}
            </p>

            <p className="mt-2 text-zinc-400">
              Manage your businesses and monitor activity.
            </p>

          </div>

          <Link
            href="/add-business"
            className="inline-flex items-center gap-3 rounded-2xl bg-amber-500 px-7 py-4 font-bold text-black transition hover:bg-amber-600"
          >
            <Plus size={20} />
            Add Business
          </Link>

        </div>
      </motion.section>

      {/* Statistics */}

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item, index) => {

          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -6,
              }}
              className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
            >
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-zinc-500">
                    {item.title}
                  </p>

                  <h2 className="mt-4 text-4xl font-black">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon className="text-white" size={30} />
                </div>

              </div>
            </motion.div>
          );

        })}

      </section>

      {/* Analytics */}

      <section className="grid gap-8 lg:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
        >

          <h2 className="mb-6 text-2xl font-bold">
            Business Categories
          </h2>

          <div className="space-y-4">

            {categoryData.map((item) => (

              <div
                key={item.category}
                className="space-y-2"
              >

                <div className="flex justify-between">

                  <span className="font-medium">
                    {item.category}
                  </span>

                  <span className="text-zinc-500">
                    {item.total}
                  </span>

                </div>

                <div className="h-3 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">

                  <div
                    style={{
                      width: `${(item.total / businessCount) * 100 || 0}%`,
                    }}
                    className="h-full rounded-full bg-amber-500"
                  />

                </div>

              </div>

            ))}

          </div>

        </motion.div>
                <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
        >
          <h2 className="mb-6 text-2xl font-bold">
            Quick Actions
          </h2>

          <div className="grid gap-4">

            <Link
              href="/add-business"
              className="group flex items-center justify-between rounded-2xl border border-zinc-200 p-5 transition hover:border-amber-500 hover:bg-amber-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-amber-500 p-3 text-black">
                  <Plus size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Add Business
                  </h3>

                  <p className="text-sm text-zinc-500">
                    Create a new business listing
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/my-businesses"
              className="group flex items-center justify-between rounded-2xl border border-zinc-200 p-5 transition hover:border-amber-500 hover:bg-amber-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-zinc-900 p-3 text-white dark:bg-zinc-700">
                  <Store size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    My Businesses
                  </h3>

                  <p className="text-sm text-zinc-500">
                    View and manage your listings
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/favorites"
              className="group flex items-center justify-between rounded-2xl border border-zinc-200 p-5 transition hover:border-amber-500 hover:bg-amber-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-red-500 p-3 text-white">
                  <Heart size={22} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Favorites
                  </h3>

                  <p className="text-sm text-zinc-500">
                    Businesses you've saved
                  </p>
                </div>
              </div>

              <ArrowRight
                size={20}
                className="transition group-hover:translate-x-1"
              />
            </Link>

          </div>
        </motion.div>

      </section>

      {/* Dashboard Summary */}

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >
        <h2 className="text-2xl font-bold">
          Account Summary
        </h2>

        <div className="mt-6 grid gap-6 md:grid-cols-3">

          <div>
            <p className="text-sm text-zinc-500">
              Businesses Owned
            </p>

            <p className="mt-2 text-3xl font-bold">
              {businessCount}
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-500">
              Favorite Businesses
            </p>

            <p className="mt-2 text-3xl font-bold">
              {favoriteCount}
            </p>
          </div>

          <div>
            <p className="text-sm text-zinc-500">
              Reviews Received
            </p>

            <p className="mt-2 text-3xl font-bold">
              {reviewCount}
            </p>
          </div>

        </div>

        {businessCount === 0 && (
          <div className="mt-8 rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-6 text-center dark:border-amber-700 dark:bg-amber-500/10">
            <h3 className="text-xl font-semibold">
              No Businesses Yet
            </h3>

            <p className="mt-2 text-zinc-500">
              Create your first business listing to start growing your presence.
            </p>

            <Link
              href="/add-business"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-600"
            >
              <Plus size={18} />
              Add Your First Business
            </Link>
          </div>
        )}
      </motion.section>

    </main>
  );
}