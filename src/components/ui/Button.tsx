import { ButtonHTMLAttributes } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

export default function Button({
  className = "",
  ...props
}: HTMLMotionProps<"button">) {
  return (
    <motion.button
      {...props}
      className={`rounded-xl px-5 py-3 font-semibold transition-all duration-300 hover:scale-105 active:scale-95 bg-amber-500 text-black hover:bg-amber-400 ${className}`}
    />
  );
}