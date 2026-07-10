"use client";

import { useEffect, useState } from "react";

import Link from "next/link";
import Image from "next/image";

import { motion } from "framer-motion";

import toast from "react-hot-toast";

import {
  Building2,
  MapPin,
  Star,
  Pencil,
  Trash2,
  Plus,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

export default function MyBusinesses() {
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBusinesses();
  }, []);

  async function loadBusinesses() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("businesses")
      .select("*")
      .eq("owner_id", user.id)
      .order("id", { ascending: false });

    if (!error) {
      setBusinesses(data || []);
    }

    setLoading(false);
  }

  async function deleteBusiness(id: number) {
    if (!confirm("Delete this business?")) return;

    const { error } = await supabase
      .from("businesses")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Business deleted");

    setBusinesses((prev) =>
      prev.filter((b) => b.id !== id)
    );
  }

    if (loading) {
    return (
      <main className="space-y-8">

        <div className="h-52 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800"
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
        className="overflow-hidden rounded-3xl bg-gradient-to-r from-black via-zinc-900 to-black p-10 text-white"
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black">
              Business Management
            </span>

            <h1 className="mt-6 text-5xl font-black">
              My Businesses
            </h1>

            <p className="mt-4 text-lg text-zinc-300">
              Manage, edit and organize your business listings.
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

      {/* Stats */}

      <section className="grid gap-6 md:grid-cols-3">

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Total Businesses
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {businesses.length}
          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Average Rating
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {businesses.length
              ? (
                  businesses.reduce(
                    (sum, b) => sum + Number(b.rating || 0),
                    0
                  ) / businesses.length
                ).toFixed(1)
              : "0.0"}
          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Categories
          </p>

          <h2 className="mt-3 text-4xl font-black">
            {
              new Set(
                businesses.map((b) => b.category)
              ).size
            }
          </h2>

        </div>

      </section>


                {businesses.length === 0 ? (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-3xl border border-dashed border-amber-300 bg-white p-16 text-center shadow-sm dark:border-amber-700 dark:bg-zinc-900"
        >
          <Building2
            size={70}
            className="mx-auto text-amber-500"
          />

          <h2 className="mt-6 text-3xl font-bold">
            No Businesses Yet
          </h2>

          <p className="mt-3 text-zinc-500">
            Add your first business and start reaching local customers.
          </p>

          <Link
            href="/add-business"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-3 font-semibold text-black transition hover:bg-amber-600"
          >
            <Plus size={18} />
            Add Business
          </Link>
        </motion.div>

      ) : (

        <section className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {businesses.map((business, index) => (

            <motion.div
              key={business.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -8,
              }}
              className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
            >

             <div className="relative h-52 w-full">
              <Image
                src={
                  business.image ||
                  "https://images.unsplash.com/photo-1556740749-887f6717d7e4"
                }
                alt={business.name}
                fill
                className="object-cover rounded-xl"
                sizes="(max-width:768px) 100vw, 33vw"
              />
            </div>

              <div className="space-y-4 p-6">

                <h2 className="text-2xl font-bold">
                  {business.name}
                </h2>

                <div className="flex items-center gap-2 text-amber-500">

                  <Star
                    size={18}
                    fill="currentColor"
                  />

                  <span className="font-semibold">
                    {Number(business.rating).toFixed(1)}
                  </span>

                </div>

                <div className="flex items-start gap-2 text-zinc-500">

                  <MapPin
                    size={18}
                    className="mt-1"
                  />

                  <span>
                    {business.address}
                  </span>

                </div>

                <div className="flex gap-3 pt-3">

                  <Link
                    href={`/edit-business/${business.id}`}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3 font-semibold text-black transition hover:bg-amber-600"
                  >
                    <Pencil size={18} />
                    Edit
                  </Link>

                  <motion.button
                    whileTap={{ scale: .95 }}
                    onClick={() => deleteBusiness(business.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-500 py-3 font-semibold text-white transition hover:bg-red-600"
                  >
                    <Trash2 size={18} />
                    Delete
                  </motion.button>

                </div>

              </div>

            </motion.div>

          ))}

        </section>

      )}

    </main>
  );
}