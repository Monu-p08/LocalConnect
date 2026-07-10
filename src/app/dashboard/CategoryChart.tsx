"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

type Props = {
  data: {
    category: string;
    total: number;
  }[];
};

export default function CategoryChart({ data }: Props) {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-amber-500 mb-6">
        📊 Businesses by Category
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="category" />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="total"
            radius={[8, 8, 0, 0]}
            fill="#f59e0b"
          />

        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}