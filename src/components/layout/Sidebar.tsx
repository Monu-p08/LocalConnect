"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import ThemeToggle from "@/components/ui/theme-toggle";
import Image from "next/image";
import {
  House,
  LayoutDashboard,
  PlusCircle,
  Store,
  Heart,
  Shield,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  MapPin,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const [user, setUser] = useState<any>(null);

  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    async function loadUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);

      if (!user) return;

     
    }

    <div className="flex items-center justify-between p-5 border-b border-zinc-800">

  <div className="flex items-center gap-3">

    <Image
      src="/logo.png"
      alt="LocalConnect"
      width={42}
      height={42}
      priority
    />

    {!collapsed && (
      <div>
        <h1 className="text-xl font-bold text-amber-400">
          LocalConnect
        </h1>

        <p className="text-xs text-zinc-400">
          Trusted Businesses
        </p>
      </div>
    )}

  </div>

  <button
    onClick={() => setCollapsed(!collapsed)}
    className="text-amber-400"
  >
    {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
  </button>

</div>

    loadUser();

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

  const menu = [
    {
      name: "Home",
      href: "/",
      icon: House,
    },
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Add Business",
      href: "/add-business",
      icon: PlusCircle,
    },
    {
      name: "My Businesses",
      href: "/my-businesses",
      icon: Store,
    },
    {
      name: "Favorites",
      href: "/favorites",
      icon: Heart,
    },
    
    {
      name: "Admin",
      href: "/admin",
      icon: Shield,
    },
  ];

  return (
    <motion.aside
      animate={{
        width: collapsed ? 88 : 280,
      }}
      transition={{
        duration: 0.3,
      }}
      className="hidden md:flex flex-col justify-between border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black"
    >
      <div>

        {/* Brand */}

        <div className="border-b border-zinc-200 p-5 dark:border-zinc-800">

          <div className="flex items-center justify-between">

            <AnimatePresence mode="wait">

              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  className="flex items-center gap-3"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-black">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <h1 className="text-xl font-bold text-amber-500">
                      LocalConnect
                    </h1>

                    <p className="text-xs text-zinc-500">
                      Trusted Businesses
                    </p>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            <button
              onClick={() => setCollapsed(!collapsed)}
              className="rounded-xl p-2 transition hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              {collapsed ? (
                <PanelLeftOpen size={20} />
              ) : (
                <PanelLeftClose size={20} />
              )}
            </button>

          </div>

        </div>

        {/* Navigation */}

        <nav className="space-y-2 p-3">

          {menu.map((item) => {
            const Icon = item.icon;

            const active = pathname === item.href;

            return (
              <motion.div
                key={item.href}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-300 ${
                    active
                      ? "bg-amber-500 text-black shadow-lg"
                      : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                  }`}
                >
                  <Icon size={22} />

                  {!collapsed && (
                    <span className="font-medium">
                      {item.name}
                    </span>
                  )}
                </Link>
              </motion.div>
            );
          })}
        </nav>
      </div>

     {/* Bottom Section */}

<div className="border-t border-zinc-200 p-4 dark:border-zinc-800">

  {!collapsed && (
    <div className="mb-4">
      <ThemeToggle />
    </div>
  )}

  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={logout}
    className="flex w-full items-center justify-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 font-medium text-red-600 transition hover:bg-red-600 hover:text-white dark:border-red-900 dark:bg-red-950/30 dark:text-red-400 dark:hover:bg-red-600 dark:hover:text-white"
  >
    <LogOut size={20} />
    {!collapsed && <span>Logout</span>}
  </motion.button>

</div>

    </motion.aside>
  );
}