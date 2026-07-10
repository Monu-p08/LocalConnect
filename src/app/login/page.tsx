"use client";

import toast from "react-hot-toast";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { motion } from "framer-motion";

import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function signUp() {
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      toast.error(error.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      await supabase.from("profiles").upsert({
        id: data.user.id,
        email: data.user.email,
        role: "user",
      });
    }

    setLoading(false);

    alert("✅ Account created successfully!");
  }

  async function login() {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    router.push("/");
  }

  return (
    <main className="min-h-screen grid lg:grid-cols-2">

      {/* Left Side */}

      <div className="relative hidden overflow-hidden lg:flex items-center justify-center bg-gradient-to-br from-black via-zinc-900 to-black p-16 text-white">

  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#f59e0b22,transparent_40%)]" />

  <motion.div
    initial={{ opacity: 0, x: -40 }}
    animate={{ opacity: 1, x: 0 }}
    className="relative max-w-xl"
  >

    <span className="rounded-full bg-amber-500 px-4 py-2 font-semibold text-black">
      ⭐ Trusted Local Directory
    </span>

    <h1 className="mt-8 text-6xl font-black leading-tight">
      Find
      <br />
      Trusted
      <br />
      Local Businesses
    </h1>

    <p className="mt-8 text-xl leading-9 text-zinc-300">
      Search restaurants, salons, medical stores, gyms,
      grocery shops and thousands of trusted local businesses.
    </p>

    <div className="mt-12 space-y-5 text-lg">

      <div className="flex items-center gap-3">
        <ShieldCheck className="text-amber-500" />
        Verified Business Listings
      </div>

      <div className="flex items-center gap-3">
        <ShieldCheck className="text-amber-500" />
        Customer Reviews
      </div>

      <div className="flex items-center gap-3">
        <ShieldCheck className="text-amber-500" />
        Favorites & Dashboard
      </div>

      <div className="flex items-center gap-3">
        <ShieldCheck className="text-amber-500" />
        Manage Your Business
      </div>

    </div>

  </motion.div>

</div>

      {/* Right Side */}

      <div className="bg-gray-100 dark:bg-black flex justify-center items-center p-8">

        <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-10">

          <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
>

  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500 text-black shadow-lg">
    <Image
  src="/logo.png"
  alt="LocalConnect"
  width={90}
  height={90}
/>
  </div>

  <h2 className="text-center text-4xl font-black">
    Welcome Back
  </h2>

  <p className="mt-3 mb-8 text-center text-zinc-500 dark:text-zinc-400">
    Sign in to continue to LocalConnect.
  </p>

</motion.div>

          <div className="relative mt-8">
            <Mail
              size={20}
              className="absolute left-4 top-4 text-zinc-400"
            />

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-2xl border border-zinc-300 bg-white py-4 pl-12 pr-4 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
            />
          </div>

          <div className="relative">

            <div className="relative mt-5">

  <Lock
    size={20}
    className="absolute left-4 top-4 text-zinc-400"
  />

  <input
    type={showPassword ? "text" : "password"}
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    placeholder="Password"
    className="w-full rounded-2xl border border-zinc-300 bg-white py-4 pl-12 pr-14 outline-none transition focus:border-amber-500 dark:border-zinc-700 dark:bg-zinc-950"
  />

  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-4 top-4 text-zinc-500"
  >
    {showPassword ? (
      <EyeOff size={20} />
    ) : (
      <Eye size={20} />
    )}
  </button>

</div>
            <motion.button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-500"
            >
              {showPassword ? "🙈" : "👁️"}
            </motion.button>

          </div>

          <motion.button
            onClick={login}
            disabled={loading}
            className="w-full mt-8 bg-amber-500 hover:bg-amber-600 text-black font-bold py-4 rounded-xl transition shadow-lg"
          >
            {loading ? "Signing In..." : "Login"}
          </motion.button>

          <motion.button
            onClick={signUp}
            disabled={loading}
            className="w-full mt-4 bg-black hover:bg-gray-900 text-white font-bold py-4 rounded-xl transition"
          >
            Create Account
          </motion.button>

          <div className="mt-8 text-center">

            <motion.button
              className="text-amber-500 hover:underline"
              onClick={() =>
                alert("Password reset will be added next.")
              }
            >
              Forgot Password?
            </motion.button>

          </div>

        </div>

      </div>

    </main>
  );
}