"use client";

import { useEffect, useState } from "react";

import { motion } from "framer-motion";

import { toast } from "react-hot-toast";

import {
  User,
  Mail,
  Phone,
  MapPin,
  FileText,
  Save,
} from "lucide-react";

import { supabase } from "@/lib/supabase";

import AvatarUpload from "./AvatarUpload";

export default function ProfilePage() {
  const [loading, setLoading] = useState(true);

  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");

  const [profile, setProfile] = useState({
    full_name: "",
    phone: "",
    address: "",
    bio: "",
    avatar: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    setEmail(user.email || "");
    setUserId(user.id);

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) {
      setProfile({
        full_name: data.full_name || "",
        phone: data.phone || "",
        address: data.address || "",
        bio: data.bio || "",
        avatar: data.avatar || "",
      });
    }

    setLoading(false);
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    const { error } = await supabase
      .from("profiles")
      .upsert({
        id: user.id,
        ...profile,
      });

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Profile Updated Successfully");
  }
    if (loading) {
    return (
      <main className="space-y-8">

        <div className="h-64 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800"
            />
          ))}
        </div>

        <div className="h-96 animate-pulse rounded-3xl bg-zinc-200 dark:bg-zinc-800" />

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
              Account Settings
            </span>

            <h1 className="mt-6 text-5xl font-black">
              My Profile
            </h1>

            <p className="mt-4 text-lg text-zinc-300">
              Keep your account information up to date.
            </p>

          </div>

          <div className="flex justify-center">

            <AvatarUpload
              userId={userId}
              avatar={profile.avatar}
              onUpload={(url) =>
                setProfile({
                  ...profile,
                  avatar: url,
                })
              }
            />

          </div>

        </div>

      </motion.section>

      {/* Stats */}

      <section className="grid gap-6 md:grid-cols-3">

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Account
          </p>

          <h2 className="mt-3 text-2xl font-bold">
            Active
          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Email
          </p>

          <h2 className="mt-3 truncate text-lg font-bold">
            {email}
          </h2>

        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">

          <p className="text-zinc-500">
            Profile Status
          </p>

          <h2 className="mt-3 text-2xl font-bold text-emerald-500">
            Complete
          </h2>

        </div>

      </section>

      {/* Profile Form */}

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: .15 }}
        className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
      >

        <form
          onSubmit={saveProfile}
          className="grid gap-6 md:grid-cols-2"
        >

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <User size={18} />
              Full Name
            </label>

            <input
              name="full_name"
              value={profile.full_name}
              onChange={handleChange}
              placeholder="Your full name"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Mail size={18} />
              Email Address
            </label>

            <input
              value={email}
              readOnly
              className="w-full cursor-not-allowed rounded-2xl border border-zinc-300 bg-zinc-100 px-4 py-3 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <Phone size={18} />
              Phone Number
            </label>

            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div>

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <MapPin size={18} />
              Address
            </label>

            <input
              name="address"
              value={profile.address}
              onChange={handleChange}
              placeholder="Your address"
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div className="md:col-span-2">

            <label className="mb-2 flex items-center gap-2 font-semibold">
              <FileText size={18} />
              Bio
            </label>

            <textarea
              rows={6}
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              placeholder="Tell people something about yourself..."
              className="w-full rounded-2xl border border-zinc-300 bg-transparent px-4 py-3 outline-none transition focus:border-amber-500 dark:border-zinc-700"
            />

          </div>

          <div className="md:col-span-2 pt-4">

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: .98 }}
              type="submit"
              className="flex w-full items-center justify-center gap-3 rounded-2xl bg-amber-500 py-4 text-lg font-bold text-black transition hover:bg-amber-600"
            >
              <Save size={20} />
              Save Profile
            </motion.button>

          </div>

        </form>

      </motion.section>

    </main>
  );
}