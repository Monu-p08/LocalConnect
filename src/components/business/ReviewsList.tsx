"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Props = {
  businessId: number;
};

export default function ReviewsList({ businessId }: Props) {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadReviews() {
      const { data, error } = await supabase
        .from("reviews")
        .select("*")
        .eq("business_id", businessId)
        .order("created_at", { ascending: false });

      if (!error) {
        setReviews(data || []);
      }

      setLoading(false);
    }

    loadReviews();
  }, [businessId]);

  if (loading) return <p>Loading reviews...</p>;

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="border rounded-lg p-4 bg-gray-50"
            >
              <div className="flex justify-between">
                <strong>{review.user_name}</strong>
                <span>{"⭐".repeat(review.rating)}</span>
              </div>

              <p className="mt-2">{review.comment}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}