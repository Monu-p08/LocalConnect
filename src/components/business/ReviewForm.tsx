"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { supabase } from "@/lib/supabase";

type Props = {
  businessId: number;
};

export default function ReviewForm({ businessId }: Props) {
  const [userName, setUserName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    // Save the review
    const { error } = await supabase.from("reviews").insert([
      {
        business_id: businessId,
        user_name: userName,
        rating,
        comment,
      },
    ]);

    if (error) {
      setLoading(false);
      toast.error(error.message);
      return;
    }

    // Get all ratings for this business
    const { data: reviews } = await supabase
      .from("reviews")
      .select("rating")
      .eq("business_id", businessId);

    if (reviews && reviews.length > 0) {
      const average =
        reviews.reduce((sum, r) => sum + Number(r.rating), 0) /
        reviews.length;

      // Update business average rating
      await supabase
        .from("businesses")
        .update({
          rating: Number(average.toFixed(1)),
        })
        .eq("id", businessId);
    }

    alert("✅ Review Added!");

    setUserName("");
    setRating(5);
    setComment("");
    setLoading(false);

    // Refresh page so new review and rating appear
    window.location.reload();
  }

  return (
    <div className="mt-10 bg-gray-100 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">
        Leave a Review
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          required
          className="w-full border p-3 rounded-lg"
        />

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full border p-3 rounded-lg"
        >
          <option value={5}>⭐⭐⭐⭐⭐ (5)</option>
          <option value={4}>⭐⭐⭐⭐ (4)</option>
          <option value={3}>⭐⭐⭐ (3)</option>
          <option value={2}>⭐⭐ (2)</option>
          <option value={1}>⭐ (1)</option>
        </select>

        <textarea
          rows={4}
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
          className="w-full border p-3 rounded-lg"
        />

        <motion.button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          {loading ? "Posting..." : "Post Review"}
        </motion.button>

      </form>
    </div>
  );
}