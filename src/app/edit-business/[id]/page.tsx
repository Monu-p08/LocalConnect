"use client";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

import { motion } from "framer-motion";

import {
  Building2,
  Phone,
  MapPin,
  Clock,
  FileText,
  Save,
  Pencil,
} from "lucide-react";


export default function EditBusiness() {
  const params = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    phone: "",
    address: "",
    map_link: "",
    hours: "",
    description: "",
  });

  useEffect(() => {
    async function loadBusiness() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data, error } = await supabase
        .from("businesses")
        .select("*")
        .eq("id", params.id)
        .eq("owner_id", user.id)
        .single();

      if (error || !data) {
        alert("Business not found or you don't have permission.");
        router.push("/my-businesses");
        return;
      }

      setFormData({
        name: data.name || "",
        category: data.category || "",
        phone: data.phone || "",
        address: data.address || "",
        map_link: data.map_link || "",
        hours: data.hours || "",
        description: data.description || "",
      });

      setLoading(false);
    }

    loadBusiness();
  }, [params.id, router]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const { error } = await supabase
      .from("businesses")
      .update(formData)
      .eq("id", params.id);

    if (error) {
      toast.error(error.message);
      return;
    }

    alert("✅ Business Updated Successfully!");

    router.push("/my-businesses");
  }

 if (loading) {
  return (
    <main className="space-y-8">

      <div className="h-60 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

      <div className="h-[650px] animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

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
            Update Listing
          </span>

          <h1 className="mt-6 text-5xl font-black">
            Edit Business
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-zinc-300">
            Update your business information to keep customers informed.
          </p>

        </div>

        <div className="hidden rounded-3xl bg-white/10 p-8 backdrop-blur lg:block">

          <Pencil
            size={70}
            className="text-amber-500"
          />

        </div>

      </div>

    </motion.section>

    {/* Form */}

    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: .15 }}
      className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
    >

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 md:grid-cols-2"
      >

          {/* Business Name */}

<div>
  <label className="mb-2 flex items-center gap-2 font-semibold">
    <Building2 size={18} className="text-amber-500" />
    Business Name
  </label>

  <input
    name="name"
    value={formData.name}
    onChange={handleChange}
    required
    placeholder="Business Name"
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Category */}

<div>
  <label className="mb-2 flex items-center gap-2 font-semibold">
    📂 Category
  </label>

  <input
    name="category"
    value={formData.category}
    onChange={handleChange}
    required
    placeholder="Restaurant, Salon..."
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Phone */}

<div>
  <label className="mb-2 flex items-center gap-2 font-semibold">
    <Phone size={18} className="text-amber-500" />
    Phone
  </label>

  <input
    name="phone"
    value={formData.phone}
    onChange={handleChange}
    required
    placeholder="+91..."
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Hours */}

<div>
  <label className="mb-2 flex items-center gap-2 font-semibold">
    <Clock size={18} className="text-amber-500" />
    Opening Hours
  </label>

  <input
    name="hours"
    value={formData.hours}
    onChange={handleChange}
    placeholder="9 AM - 9 PM"
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Address */}

<div className="md:col-span-2">
  <label className="mb-2 flex items-center gap-2 font-semibold">
    <MapPin size={18} className="text-amber-500" />
    Address
  </label>

  <input
    name="address"
    value={formData.address}
    onChange={handleChange}
    required
    placeholder="Business Address"
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Google Maps */}

<div className="md:col-span-2">
  <label className="mb-2 font-semibold">
    📍 Google Maps Link
  </label>

  <input
    name="map_link"
    value={formData.map_link}
    onChange={handleChange}
    placeholder="https://maps.google.com/..."
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

{/* Description */}

<div className="md:col-span-2">
  <label className="mb-2 flex items-center gap-2 font-semibold">
    <FileText size={18} className="text-amber-500" />
    Description
  </label>

  <textarea
    rows={6}
    name="description"
    value={formData.description}
    onChange={handleChange}
    placeholder="Tell customers about your business..."
    className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />
</div>

         <motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  type="submit"
  className="md:col-span-2 flex items-center justify-center gap-3 rounded-2xl bg-amber-500 py-4 text-lg font-bold text-black shadow-lg transition hover:bg-amber-400"
>
  <Save size={22} />

  Save Changes
</motion.button>

              </form>

    </motion.section>

  </main>
);

}