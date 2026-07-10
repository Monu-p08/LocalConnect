"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    getUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function logout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-amber-500 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
          <Link
            href="/"
            className="text-3xl font-extrabold tracking-wide text-amber-400 hover:text-amber-300 transition"
          >
            🏪 LocalConnect
          </Link>
        </motion.div>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-8">

          <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
            <Link href="/" className="text-gray-300 hover:text-amber-400 transition font-medium">
              Home
            </Link>
          </motion.div>

          <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
            <Link href="/dashboard" className="text-gray-300 hover:text-amber-400 transition font-medium">
              Dashboard
            </Link>
          </motion.div>

          <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
            <Link href="/add-business" className="text-gray-300 hover:text-amber-400 transition font-medium">
              Add Business
            </Link>
          </motion.div>

          {user && (
            <>
              <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
                <Link href="/my-businesses" className="text-gray-300 hover:text-amber-400 transition font-medium">
                  My Businesses
                </Link>
              </motion.div>

              <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
                <Link href="/favorites" className="text-gray-300 hover:text-amber-400 transition font-medium">
                  Favorites
                </Link>
              </motion.div>
            </>
          )}

          <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
            <Link href="/admin" className="text-gray-300 hover:text-amber-400 transition font-medium">
              Admin
            </Link>
          </motion.div>

        </div>

        {/* Right */}
        <div className="flex items-center gap-4">

          <ThemeToggle />

          {user ? (
            <>
              <span className="hidden md:block text-gray-300 text-sm">
                {user.email}
              </span>

              <motion.button
                onClick={logout}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.97 }}
                className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-5 py-2 rounded-xl transition shadow-lg"
              >
                Logout
              </motion.button>
            </>
          ) : (
            <motion.div whileHover={{ x: 5 }} whileTap={{ scale: 0.97 }}>
              <Link href="/login" className="bg-amber-500 hover:bg-amber-600 text-black font-semibold px-5 py-2 rounded-xl transition shadow-lg">
                Login
              </Link>
            </motion.div>
          )}

        </div>
      </div>
    </nav>
  );
}