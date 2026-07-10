"use client";

import Sidebar from "./Sidebar";
import Header from "./Header";
import { motion } from "framer-motion";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="
        flex
        h-screen
        overflow-hidden
        bg-slate-50
        text-zinc-900
        transition-colors
        duration-300
        dark:bg-zinc-950
        dark:text-white
      "
    >
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />

        <motion.main
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            ease: "easeOut",
          }}
          className="
            flex-1
            overflow-y-auto
            px-6
            py-6
            lg:px-8
            scrollbar-thin
            scrollbar-thumb-zinc-300
            dark:scrollbar-thumb-zinc-700
          "
        >
          <div className="mx-auto w-full max-w-7xl">
            {children}
          </div>
        </motion.main>
      </div>
    </div>
  );
}