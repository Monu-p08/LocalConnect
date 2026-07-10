"use client";

import { motion } from "framer-motion";

export default function Logo({
  collapsed,
}: {
  collapsed: boolean;
}) {
  return (
    <motion.div
      layout
      className="flex items-center gap-3 px-4 py-4"
    >
      <div className="h-11 w-11 rounded-xl bg-amber-500 flex items-center justify-center text-black font-bold text-xl shadow-lg">
        🏪
      </div>

      {!collapsed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h2 className="font-bold text-lg">
            LocalConnect
          </h2>

          <p className="text-xs text-zinc-400">
            Business Directory
          </p>
        </motion.div>
      )}
    </motion.div>
  );
}