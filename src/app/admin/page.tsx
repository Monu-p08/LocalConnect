"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

import {
  Shield,
  Users,
  Store,
  Star,
  Heart,
  ChevronRight,
} from "lucide-react";

export default function AdminPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    users: 0,
    businesses: 0,
    reviews: 0,
    favorites: 0,
  });

  useEffect(() => {
    checkAdmin();
  }, []);

  async function checkAdmin() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();

    if (!profile?.is_admin) {
      router.push("/");
      return;
    }

    const { count: users } = await supabase
      .from("profiles")
      .select("*", { count: "exact", head: true });

    const { count: businesses } = await supabase
      .from("businesses")
      .select("*", { count: "exact", head: true });

    const { count: reviews } = await supabase
      .from("reviews")
      .select("*", { count: "exact", head: true });

    const { count: favorites } = await supabase
      .from("favorites")
      .select("*", { count: "exact", head: true });

    setStats({
      users: users || 0,
      businesses: businesses || 0,
      reviews: reviews || 0,
      favorites: favorites || 0,
    });

    setLoading(false);
  }

  if (loading) {
    return (
      <main className="space-y-8">

        <div className="h-60 rounded-3xl bg-zinc-200 dark:bg-zinc-800 animate-pulse" />

        <div className="grid md:grid-cols-4 gap-6">

          {[1,2,3,4].map((i)=>(
            <div
              key={i}
              className="h-44 rounded-3xl bg-zinc-200 dark:bg-zinc-800 animate-pulse"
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

      <div className="flex items-center justify-between">

        <div>

          <span className="rounded-full bg-amber-500 px-4 py-2 font-semibold text-black">
            Administrator
          </span>

          <h1 className="mt-6 text-5xl font-black">
            Admin Dashboard
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-zinc-300">
            Manage users, businesses, reviews and monitor your LocalConnect platform.
          </p>

        </div>

        <div className="hidden lg:block rounded-3xl bg-white/10 p-8">

          <Shield
            size={70}
            className="text-amber-500"
          />

        </div>

      </div>

    </motion.section>

    {/* Statistics */}

    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <motion.div
        whileHover={{ x: 5 }}
        whileTap={{ scale: 0.97 }}
      >
        <Link
          href="/admin/users"
          className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition"
        >
          <h3 className="text-2xl font-bold">
            👥 Manage Users
          </h3>

          <p className="mt-3 text-gray-600">
            Promote users to admin or remove admin access.
          </p>
        </Link>
      </motion.div>

      {[
        {
          title: "Users",
          value: stats.users,
          icon: <Users size={34} />,
        },
        {
          title: "Businesses",
          value: stats.businesses,
          icon: <Store size={34} />,
        },
        {
          title: "Reviews",
          value: stats.reviews,
          icon: <Star size={34} />,
        },
        {
          title: "Favorites",
          value: stats.favorites,
          icon: <Heart size={34} />,
        },
      ].map((card, index) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -6 }}
          className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition dark:border-zinc-800 dark:bg-zinc-900"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-zinc-500">
                {card.title}
              </p>
              <h2 className="mt-3 text-5xl font-black">
                {card.value}
              </h2>
            </div>

            <div className="rounded-2xl bg-amber-500/10 p-5 text-amber-500">
              {card.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </section>

    <div className="mt-6">

      <h2 className="text-3xl font-black">
        Management Center
      </h2>

      <p className="mt-2 text-zinc-500 dark:text-zinc-400">
        Manage every aspect of your LocalConnect platform.
      </p>

    </div>

    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

      {[
        {
          href: "/admin/users",
          title: "Manage Users",
          description: "View users, promote admins and manage accounts.",
          icon: <Users size={36} />,
        },
        {
          href: "/admin/businesses",
          title: "Manage Businesses",
          description: "Approve, edit or remove business listings.",
          icon: <Store size={36} />,
        },
        {
          href: "/admin/reviews",
          title: "Manage Reviews",
          description: "Moderate reviews and remove inappropriate content.",
          icon: <Star size={36} />,
        },
      ].map((item, index) => (
        <motion.div
          key={item.href}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ y: -8 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            href={item.href}
            className="group block rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all hover:border-amber-500 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center justify-between">

              <div className="rounded-2xl bg-amber-500/10 p-4 text-amber-500">
                {item.icon}
              </div>

              <ChevronRight
                className="text-zinc-400 transition-transform group-hover:translate-x-1"
                size={24}
              />

            </div>

            <h3 className="mt-8 text-2xl font-bold">
              {item.title}
            </h3>

            <p className="mt-3 leading-7 text-zinc-500 dark:text-zinc-400">
              {item.description}
            </p>

          </Link>
        </motion.div>
      ))}

    </div>

    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.4 }}
      className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >

      <h2 className="text-2xl font-bold">
        Platform Overview
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <div>
          <p className="text-zinc-500">Registered Users</p>
          <p className="mt-2 text-4xl font-black">
            {stats.users}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">Business Listings</p>
          <p className="mt-2 text-4xl font-black">
            {stats.businesses}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">Customer Reviews</p>
          <p className="mt-2 text-4xl font-black">
            {stats.reviews}
          </p>
        </div>

        <div>
          <p className="text-zinc-500">Favorites Saved</p>
          <p className="mt-2 text-4xl font-black">
            {stats.favorites}
          </p>
        </div>

      </div>

    </motion.section>
  </main>
  );
}
