"use client";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AdminBusinesses() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState<any[]>([]);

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
      toast.error("Access Denied");
      router.push("/");
      return;
    }

    loadBusinesses();
  }

  async function loadBusinesses() {
    const { data, error } = await supabase
      .from("businesses")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      toast.error(error.message);
    } else {
      setBusinesses(data || []);
    }

    setLoading(false);
  }

  async function deleteBusiness(id: number) {
    const confirmed = window.confirm(
      "Delete this business permanently?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("businesses")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Business deleted successfully");

    setBusinesses((prev) =>
      prev.filter((business) => business.id !== id)
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">
        <h1 className="text-3xl font-bold text-amber-500 animate-pulse">
          Loading Businesses...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-black p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-5xl font-extrabold text-amber-500">
            🏪 Manage Businesses
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            View and moderate all registered businesses.
          </p>

        </div>

        {businesses.length === 0 ? (

          <div className="rounded-3xl bg-white dark:bg-gray-900 shadow-xl p-12 text-center">

            <div className="text-6xl mb-4">🏪</div>

            <h2 className="text-2xl font-bold dark:text-white">
              No Businesses Found
            </h2>

            <p className="text-gray-500 mt-2">
              Businesses will appear here once users add them.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-8">

            {businesses.map((business) => (

              <motion.div
                key={business.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-3xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-800"
              >

                {/* Image */}

                <img
                  src={
                    business.image ||
                    "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800"
                  }
                  alt={business.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">

                  <div className="flex items-center justify-between">

                    <h2 className="text-2xl font-bold dark:text-white">
                      {business.name}
                    </h2>

                    <span className="rounded-full bg-amber-500 px-3 py-1 text-sm font-semibold text-black">
                      {business.category}
                    </span>

                  </div>

                  <div className="mt-6 space-y-3 text-gray-600 dark:text-gray-300">

                    <p>⭐ Rating: {Number(business.rating).toFixed(1)}</p>

                    <p>📍 {business.address}</p>

                    <p>📞 {business.phone}</p>

                    {business.hours && (
                      <p>🕒 {business.hours}</p>
                    )}

                  </div>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteBusiness(business.id)}
                    className="mt-8 w-full rounded-xl bg-red-600 py-3 font-bold text-white transition hover:bg-red-700"
                  >
                    🗑 Delete Business
                  </motion.button>

                </div>

              </motion.div>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}