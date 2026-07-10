"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { toast } from "react-hot-toast";

type Props = {
  userId: string;
  avatar: string;
  onUpload: (url: string) => void;
};

export default function AvatarUpload({
  userId,
  avatar,
  onUpload,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  async function uploadAvatar(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const ext = file.name.split(".").pop();

const fileName = `${userId}/avatar.${ext}`;

    const { error } = await supabase.storage
      .from("avatars")
      .upload(fileName, file, {
        upsert: true,
      });

    if (error) {
      toast.error(error.message);
      return;
    }

    const { data } = supabase.storage
      .from("avatars")
      .getPublicUrl(fileName);

    onUpload(data.publicUrl);

    toast.success("Avatar updated");
  }

  return (
    <div className="flex flex-col items-center">

      <img
        src={
          avatar ||
          "https://ui-avatars.com/api/?background=F59E0B&color=000&name=User"
        }
        alt="User avatar"
        width={128}
        height={128}
        className="w-32 h-32 rounded-full object-cover border-4 border-amber-500 shadow-lg"
      />

      <motion.button
        onClick={() => inputRef.current?.click()}
        className="mt-5 bg-amber-500 hover:bg-amber-600 px-5 py-2 rounded-xl font-bold"
      >
        Change Photo
      </motion.button>

      <input
        ref={inputRef}
        type="file"
        hidden
        accept="image/*"
        onChange={uploadAvatar}
      />

    </div>
  );
}