"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface SidebarItemProps {
  href: string;
  icon: React.ElementType;
  title: string;
  active: boolean;
  collapsed: boolean;
}

export default function SidebarItem({
  href,
  icon: Icon,
  title,
  active,
  collapsed,
}: SidebarItemProps) {
  return (
    <motion.div
      whileHover={{ x: 5 }}
      whileTap={{ scale: 0.97 }}
    >
      <Link href={href}>
        <div
          className={`mx-3 mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
            active
              ? "bg-amber-500 text-black shadow-lg"
              : "hover:bg-zinc-800 dark:hover:bg-zinc-800"
          }`}
        >
          <Icon size={22} />

          {!collapsed && (
            <span className="font-medium">
              {title}
            </span>
          )}
        </div>
      </Link>
    </motion.div>
  );
}