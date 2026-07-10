"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Header() {
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (data) {
        setProfile(data);
      }
    }

    loadUser();
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/80 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="flex h-20 items-center justify-between px-6 lg:px-8">

        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-1"
        >
          <h2 className="text-3xl font-bold tracking-tight text-amber-500">
            Welcome 👋
          </h2>

          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Find and manage trusted local businesses
          </p>
        </motion.div>

        {/* Right */}
        <Link href="/profile">
          <motion.div
            whileHover={{ scale: 1.03 }}
            className="flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-2 shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
          >
            <img
              src={
                profile?.avatar ||
                `https://ui-avatars.com/api/?background=F59E0B&color=000&name=${
                  profile?.full_name || user?.email || "User"
                }`
              }
              alt="Profile"
              className="h-12 w-12 rounded-full border-2 border-amber-500 object-cover"
            />

            <div className="hidden text-left md:block">
              <h3 className="font-semibold">
                {profile?.full_name || "Complete Profile"}
              </h3>

              <p className="max-w-[180px] truncate text-sm text-zinc-500">
                {user?.email}
              </p>
            </div>
          </motion.div>
        </Link>

      </div>
    </header>
  );
}