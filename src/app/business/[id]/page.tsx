import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function BusinessDetails({ params }: PageProps) {
  const { id } = await params;

  const { data: business, error } = await supabase
    .from("businesses")
    .select("*")
    .eq("id", Number(id))
    .single();

  if (error || !business) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">

        <h1 className="text-4xl font-bold text-blue-600">
          {business.name}
        </h1>

        <p className="mt-4 text-lg">
          ⭐ {business.rating} / 5
        </p>

        <p className="mt-2">
          📂 {business.category}
        </p>

        <p className="mt-2">
          📍 {business.address}
        </p>

        <p className="mt-2">
          📞 {business.phone}
        </p>

        <p className="mt-2">
          🕒 {business.hours || "Not Available"}
        </p>

        {business.description && (
          <>
            <h2 className="text-2xl font-semibold mt-8">
              About
            </h2>

            <p className="mt-2 text-gray-600">
              {business.description}
            </p>
          </>
        )}

        <div className="flex gap-4 mt-8 flex-wrap">

          <a
            href={`tel:${business.phone}`}
            className="bg-green-600 text-white px-5 py-3 rounded-lg"
          >
            📞 Call
          </a>

          <a
            href={`https://wa.me/${business.phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-5 py-3 rounded-lg"
          >
            💬 WhatsApp
          </a>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              business.address
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-5 py-3 rounded-lg"
          >
            📍 Directions
          </a>

        </div>

      </div>
    </main>
  );
}