"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Bar,
} from "recharts";

type Props = {
  businesses: any[];
};

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#ca8a04",
  "#9333ea",
  "#0891b2",
];

export default function AnalyticsCharts({ businesses }: Props) {
  // Businesses per category
  const categoryMap: Record<string, number> = {};

  businesses.forEach((business) => {
    categoryMap[business.category] =
      (categoryMap[business.category] || 0) + 1;
  });

  const categoryData = Object.entries(categoryMap).map(
    ([name, value]) => ({
      name,
      value,
    })
  );

  // Ratings
  const ratingData = businesses.map((business) => ({
    name: business.name,
    Rating: Number(business.rating),
  }));

  return (
    <div className="grid lg:grid-cols-2 gap-8 mt-10">

      {/* Pie Chart */}

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">
          🥧 Businesses by Category
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>

            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {categoryData.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>
        </ResponsiveContainer>

      </div>

      {/* Bar Chart */}

      <div className="bg-white rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-bold mb-6">
          ⭐ Business Ratings
        </h2>

        <ResponsiveContainer width="100%" height={300}>

          <BarChart data={ratingData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" hide />

            <YAxis domain={[0, 5]} />

            <Tooltip />

            <Bar dataKey="Rating" fill="#2563eb" />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}