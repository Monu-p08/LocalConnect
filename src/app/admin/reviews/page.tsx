"use client";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminReviews() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState<any[]>([]);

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

    loadReviews();
  }

  async function loadReviews() {
    const { data, error } = await supabase
      .from("reviews")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      toast.error(error.message);
    } else {
      setReviews(data || []);
    }

    setLoading(false);
  }

  async function deleteReview(id: number) {
    const confirmed = window.confirm(
      "Delete this review permanently?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("reviews")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Review deleted");

    setReviews((prev) =>
      prev.filter((review) => review.id !== id)
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">
        <h1 className="text-3xl font-bold text-amber-500 animate-pulse">
          Loading Reviews...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-black p-8">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">

          <h1 className="text-5xl font-extrabold text-amber-500">
            ⭐ Manage Reviews
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Moderate customer reviews across all businesses.
          </p>

        </div>

        {reviews.length === 0 ? (

          <div className="rounded-3xl bg-white dark:bg-gray-900 shadow-xl p-12 text-center">

            <div className="text-6xl mb-4">⭐</div>

            <h2 className="text-2xl font-bold dark:text-white">
              No Reviews Found
            </h2>

            <p className="text-gray-500 mt-2">
              Customer reviews will appear here.
            </p>

          </div>

        ) : (

          <div className="space-y-6">

            {reviews.map((review) => (

              <motion.div
                key={review.id}
                whileHover={{ y: -4 }}
                className="rounded-3xl bg-white dark:bg-gray-900 shadow-xl border border-gray-200 dark:border-gray-800 p-8"
              >

                <div className="flex justify-between items-start">

                  <div className="flex-1">

                    <div className="flex items-center gap-4 mb-4">

                      <div className="w-14 h-14 rounded-full bg-amber-500 flex items-center justify-center text-black text-xl font-bold">
                        ⭐
                      </div>

                      <div>

                        <h2 className="text-xl font-bold dark:text-white">
                          Business ID #{review.business_id}
                        </h2>

                        <p className="text-gray-500">
                          User ID: {review.user_id}
                        </p>

                      </div>

                    </div>

                    <div className="flex text-amber-500 text-xl mb-4">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </div>

                    <p className="leading-8 text-gray-700 dark:text-gray-300">
                      {review.comment}
                    </p>

                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteReview(review.id)}
                    className="ml-8 rounded-xl bg-red-600 hover:bg-red-700 text-white px-6 py-3 font-bold"
                  >
                    Delete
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