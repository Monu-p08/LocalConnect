"use client";

import { toast } from "react-hot-toast";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminUsers() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    checkAdmin();
  }, []);

  async function checkAdmin() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();

    if (!profile?.is_admin) {
      toast.error("Access Denied");
      router.push("/");
      return;
    }

    loadUsers();
  }

  async function loadUsers() {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      toast.error(error.message);
    } else {
      setUsers(data || []);
    }

    setLoading(false);
  }

  async function toggleAdmin(id: string, current: boolean) {
    const { error } = await supabase
      .from("profiles")
      .update({
        is_admin: !current,
      })
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(
      !current ? "User promoted to Admin" : "Admin access removed"
    );

    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, is_admin: !current }
          : user
      )
    );
  }

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-black">
        <h1 className="text-3xl font-bold text-amber-500 animate-pulse">
          Loading Users...
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 dark:bg-black p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-10">

          <h1 className="text-5xl font-extrabold text-amber-500">
            👥 Manage Users
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Promote users to administrators or remove admin access.
          </p>

        </div>

        {/* Table */}

        <div className="overflow-hidden rounded-3xl bg-white dark:bg-gray-900 shadow-2xl border border-gray-200 dark:border-gray-800">

          <table className="w-full">

            <thead className="bg-amber-500 text-black">

              <tr>

                <th className="p-5 text-left font-bold">
                  User
                </th>

                <th className="p-5 text-center font-bold">
                  Status
                </th>

                <th className="p-5 text-center font-bold">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <motion.tr
                  key={user.id}
                  whileHover={{ backgroundColor: "rgba(245,158,11,.08)" }}
                  className="border-b border-gray-200 dark:border-gray-800"
                >

                  {/* User */}

                  <td className="p-5">

                    <div className="flex items-center gap-4">

                      <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-black font-bold text-lg">

                        {user.email?.charAt(0).toUpperCase()}

                      </div>

                      <div>

                        <p className="font-semibold dark:text-white">
                          {user.email}
                        </p>

                        <p className="text-sm text-gray-500">
                          {user.full_name || "No Name"}
                        </p>

                      </div>

                    </div>

                  </td>

                  {/* Role */}

                  <td className="text-center">

                    {user.is_admin ? (

                      <span className="px-4 py-2 rounded-full bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 font-semibold">
                        Admin
                      </span>

                    ) : (

                      <span className="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-800 dark:text-gray-300">
                        User
                      </span>

                    )}

                  </td>

                  {/* Button */}

                  <td className="text-center">

                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() =>
                        toggleAdmin(user.id, user.is_admin)
                      }
                      className={`px-6 py-3 rounded-xl font-bold transition ${
                        user.is_admin
                          ? "bg-red-600 hover:bg-red-700 text-white"
                          : "bg-amber-500 hover:bg-amber-600 text-black"
                      }`}
                    >
                      {user.is_admin
                        ? "Remove Admin"
                        : "Make Admin"}
                    </motion.button>

                  </td>

                </motion.tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </main>
  );
}