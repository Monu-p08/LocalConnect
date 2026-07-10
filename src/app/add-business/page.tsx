"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Store,
  Phone,
  MapPin,
  Clock,
  Image as ImageIcon,
  FileText,
  Upload,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

export default function AddBusiness() {
  const router = useRouter();
  const [checkingUser, setCheckingUser] = useState(true);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    phone: "",
    address: "",
    map_link: "",
    hours: "",
    description: "",
  });

  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  useEffect(() => {
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      setCheckingUser(false);
    }

    checkUser();
  }, [router]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    let imageUrl = "";

    if (image) {
      const filename = `${Date.now()}-${image.name}`;

      const { error: uploadError } = await supabase.storage
        .from("business-images")
        .upload(filename, image);

      if (uploadError) {
        toast.error(uploadError.message);
        setLoading(false);
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage
        .from("business-images")
        .getPublicUrl(filename);

      imageUrl = publicUrl;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();
      console.log("Image URL:", imageUrl);
    const { error } = await supabase.from("businesses").insert([
      {
        ...formData,
        image: imageUrl,
        rating: 0,
        owner_id: user?.id,
      },
    ]);

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Business Added Successfully");

    router.push("/");
  }

    if (checkingUser) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <div className="space-y-4 text-center">
          <div className="mx-auto h-16 w-16 animate-spin rounded-full border-4 border-amber-500 border-t-transparent" />
          <h2 className="text-2xl font-bold">
            Checking Login...
          </h2>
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
        <div className="max-w-3xl">

          <span className="rounded-full bg-amber-500 px-4 py-2 text-sm font-semibold text-black">
            Business Directory
          </span>

          <h1 className="mt-6 text-5xl font-black">
            Add Your Business
          </h1>

          <p className="mt-4 text-lg text-zinc-300">
            Fill in your business information below and publish it to
            LocalConnect.
          </p>

        </div>
      </motion.section>

      {/* Form */}

      <motion.form
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .1 }}
        onSubmit={handleSubmit}
        className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >

        <div className="grid gap-6 md:grid-cols-2">

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Store size={18}/>
              Business Name
            </label>

            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="ABC Restaurant"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Store size={18}/>
              Category
            </label>

            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              placeholder="Restaurant"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Phone size={18}/>
              Phone
            </label>

            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+91..."
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Clock size={18}/>
              Opening Hours
            </label>

            <input
              name="hours"
              value={formData.hours}
              onChange={handleChange}
              placeholder="9AM - 10PM"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div className="md:col-span-2">

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <MapPin size={18}/>
              Address
            </label>

            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
              placeholder="Business Address"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div className="md:col-span-2">

            <label className="mb-2 font-semibold">
              Google Maps Link
            </label>

            <input
              name="map_link"
              value={formData.map_link}
              onChange={handleChange}
              placeholder="https://maps.google.com/..."
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

                    <div className="md:col-span-2">

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <FileText size={18} />
              Business Description
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              placeholder="Tell customers about your business..."
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          {/* Image Upload */}

          <div className="md:col-span-2">

            <label className="mb-3 flex items-center gap-2 font-semibold">
              <ImageIcon size={18} />
              Business Image
            </label>

            {preview ? (
              <div className="overflow-hidden rounded-3xl border border-zinc-300 dark:border-zinc-700">

                <img
                  src={preview}
                  alt="Preview"
                  className="h-72 w-full object-cover"
                />

              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-zinc-300 px-8 py-16 text-center transition hover:border-amber-500 dark:border-zinc-700">

                <Upload
                  size={48}
                  className="mb-4 text-amber-500"
                />

                <h3 className="text-xl font-semibold">
                  Upload Business Image
                </h3>

                <p className="mt-2 text-zinc-500">
                  JPG, PNG or WEBP
                </p>

                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => {
                    if (!e.target.files?.length) return;

                    const file = e.target.files[0];

                    setImage(file);
                    setPreview(URL.createObjectURL(file));
                  }}
                />

              </label>
            )}

          </div>

        </div>

        {/* Submit */}

        <div className="mt-10">

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
            type="submit"
            className="flex w-full items-center justify-center rounded-2xl bg-amber-500 py-4 text-lg font-bold text-black transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? (
              <>
                <div className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent" />
                Saving Business...
              </>
            ) : (
              <>
                <Store className="mr-3" size={20} />
                Add Business
              </>
            )}
          </motion.button>

        </div>

      </motion.form>

    </main>
  );
}