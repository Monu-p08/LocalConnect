"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {
  MapPin,
  Phone,
  MessageCircle,
  Star,
  ArrowRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

type BusinessCardProps = {
  id: number;
  name: string;
  category: string;
  rating: number;
  address: string;
  phone: string;
  image: string;
};

export default function BusinessCard({
  id,
  name,
  category,
  rating,
  address,
  phone,
  image,
}: BusinessCardProps) {
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    checkFavorite();
  }, [id]);

  async function checkFavorite() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { data } = await supabase
      .from("favorites")
      .select("id")
      .eq("user_id", user.id)
      .eq("business_id", id)
      .maybeSingle();

    setFavorite(!!data);
  }

  async function toggleFavorite() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      toast.error("Please login first.");
      return;
    }

    if (favorite) {
      const { error } = await supabase
        .from("favorites")
        .delete()
        .eq("user_id", user.id)
        .eq("business_id", id);

      if (error) {
        toast.error(error.message);
        return;
      }

      setFavorite(false);
      toast.success("Removed from favorites");
    } else {
      const { error } = await supabase.from("favorites").insert([
        {
          user_id: user.id,
          business_id: id,
        },
      ]);

      if (error) {
        toast.error(error.message);
        return;
      }

      setFavorite(true);
      toast.success("Added to favorites");
    }
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-md hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Image */}
      <div className="relative h-56 w-full overflow-hidden">
  <Image
    src={
      image ||
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4"
    }
    alt={name}
    fill
    unoptimized
    sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 33vw"
    className="object-cover transition-transform duration-300 group-hover:scale-105"
    priority={false}
  />
</div>

      {/* Content */}
      <div className="space-y-4 p-6">
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
          {category}
        </span>

        <h2 className="text-2xl font-bold">{name}</h2>

        <div className="flex items-center gap-2">
          <Star
            size={18}
            className="fill-amber-500 text-amber-500"
          />
          <span className="font-semibold">
            {rating.toFixed(1)}
          </span>
        </div>

        <div className="flex items-start gap-2 text-sm text-zinc-500">
          <MapPin size={18} className="mt-0.5" />
          <span>{address}</span>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-2">
          <a
            href={`tel:${phone}`}
            className="flex items-center justify-center rounded-xl bg-zinc-900 py-3 text-white hover:bg-black dark:bg-zinc-700"
          >
            <Phone size={18} />
          </a>

          <a
            href={`https://wa.me/${phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center rounded-xl bg-amber-500 py-3 text-black hover:bg-amber-600"
          >
            <MessageCircle size={18} />
          </a>

          <Link
            href={`/business/${id}`}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-3 font-semibold text-black hover:bg-amber-600"
          >
            Details
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}