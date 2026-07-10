"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import Image from "next/image";
import ReviewsList from "@/components/business/ReviewsList";
import ReviewForm from "@/components/business/ReviewForm";
import {
  Star,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
  Building2,
} from "lucide-react";

export default function BusinessPage() {
  const params = useParams();
  const id = params?.id;
  const [business, setBusiness] = useState<Record<string, any> | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const fetchBusiness = async () => {
      const { data, error } = await supabase
        .from("businesses")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
        setBusiness(null);
      } else {
        setBusiness(data);
      }

      setLoading(false);
    };

    fetchBusiness();
  }, [id]);

  if (loading) {
    return (
      <main className="space-y-8">

        <div className="h-[450px] animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

        <div className="grid gap-8 lg:grid-cols-3">

          <div className="lg:col-span-2 h-96 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

          <div className="h-96 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

        </div>

      </main>
    );
  }

  if (!business) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center">

        <div className="rounded-3xl border border-zinc-200 bg-white p-14 text-center shadow-lg dark:border-zinc-800 dark:bg-zinc-900">

          <Building2 className="mx-auto mb-6 h-20 w-20 text-amber-500" />

          <h1 className="text-4xl font-black">
            Business Not Found
          </h1>

          <p className="mt-4 text-zinc-500">
            This business may have been removed.
          </p>

        </div>

      </main>
    );
  }

  return (
    <main className="space-y-10">

      <section className="relative overflow-hidden rounded-3xl">

        {business.image ? (
  <div className="relative h-[520px] w-full">
    <Image
  src={business.image}
  alt={business.name}
  fill
  unoptimized
  sizes="100vw"
  className="object-cover"
/>
  </div>
) : (
          <div className="flex h-[520px] items-center justify-center bg-zinc-300 dark:bg-zinc-800">
            <Building2 size={120} />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        <div className="absolute bottom-10 left-10">

          <span className="rounded-full bg-amber-500 px-4 py-2 font-bold text-black">
            {business.category}
          </span>

          <h1 className="mt-5 text-6xl font-black text-white">
            {business.name}
          </h1>

          <div className="mt-6 flex items-center gap-4 text-white">

            <div className="flex items-center gap-2">

              <Star
                size={22}
                fill="#f59e0b"
                className="text-amber-500"
              />

              <span className="text-2xl font-bold">
                {Number(business.rating).toFixed(1)}
              </span>

            </div>

            <span className="text-zinc-300">
              Trusted Local Business
            </span>

          </div>

        </div>

      </section>
      {/* Main Content */}

      <section className="grid gap-8 lg:grid-cols-3">

        {/* Left */}

        <div className="space-y-8 lg:col-span-2">

          {/* Contact Buttons */}

          <div className="flex flex-wrap gap-4">

            <a
              href={`tel:${business.phone}`}
              className="flex items-center gap-3 rounded-2xl bg-amber-500 px-6 py-4 font-bold text-black transition hover:bg-amber-600"
            >
              <Phone size={20} />
              Call
            </a>

            <a
              href={`https://wa.me/${business.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-2xl bg-emerald-600 px-6 py-4 font-bold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>

            {business.map_link && (
              <a
                href={business.map_link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl bg-zinc-900 px-6 py-4 font-bold text-white transition hover:bg-black dark:bg-zinc-800"
              >
                <Navigation size={20} />
                Directions
              </a>
            )}

          </div>

          {/* Business Information */}

          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

            <h2 className="mb-8 text-3xl font-black">
              Business Information
            </h2>

            <div className="space-y-8">

              <div className="flex gap-4">

                <div className="rounded-2xl bg-amber-500/10 p-4">
                  <MapPin className="text-amber-500" />
                </div>

                <div>

                  <p className="text-sm text-zinc-500">
                    Address
                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {business.address}
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="rounded-2xl bg-amber-500/10 p-4">
                  <Phone className="text-amber-500" />
                </div>

                <div>

                  <p className="text-sm text-zinc-500">
                    Phone Number
                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {business.phone}
                  </p>

                </div>

              </div>

              <div className="flex gap-4">

                <div className="rounded-2xl bg-amber-500/10 p-4">
                  <Clock className="text-amber-500" />
                </div>

                <div>

                  <p className="text-sm text-zinc-500">
                    Opening Hours
                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {business.hours || "Not Provided"}
                  </p>

                </div>

              </div>

              <div>

                <h3 className="mb-4 text-xl font-bold">
                  About Business
                </h3>

                <p className="leading-8 text-zinc-600 dark:text-zinc-300">
                  {business.description ||
                    "No description has been added yet."}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Right */}

        <aside className="space-y-6">

          <div className="rounded-3xl bg-gradient-to-br from-black via-zinc-900 to-black p-8 text-center text-white">

            <p className="text-zinc-400">
              Average Rating
            </p>

            <h2 className="mt-4 text-7xl font-black text-amber-500">
              {Number(business.rating).toFixed(1)}
            </h2>

            <div className="mt-6 flex justify-center gap-1 text-amber-400">

              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={22}
                  fill={
                    i < Math.round(Number(business.rating))
                      ? "#f59e0b"
                      : "transparent"
                  }
                  className="text-amber-500"
                />
              ))}

            </div>

            <p className="mt-6 text-zinc-400">
              Trusted by Local Customers
            </p>

          </div>

          <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

            <h3 className="mb-6 text-xl font-bold">
              Quick Info
            </h3>

            <div className="space-y-5">

              <div className="flex justify-between">

                <span className="text-zinc-500">
                  Category
                </span>

                <span className="font-bold">
                  {business.category}
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-zinc-500">
                  Status
                </span>

                <span className="font-bold text-emerald-500">
                  Open
                </span>

              </div>

              <div className="flex justify-between">

                <span className="text-zinc-500">
                  Verified
                </span>

                <span className="font-bold text-amber-500">
                  Yes
                </span>

              </div>

            </div>

          </div>

        </aside>

      </section>
    </main>
  );
}
