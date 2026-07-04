import Link from "next/link";

type BusinessCardProps = {
  id: number;
  name: string;
  category: string;
  rating: number;
  address: string;
  phone: string;
  image: string;
};

export default function BusinessCard({
  id,
  name,
  category,
  rating,
  address,
  phone,
   image,
}: BusinessCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden">

      {/* Top Banner */}
      <img
  src={image}
  alt={name}
  className="w-full h-40 object-cover"
/>

      <div className="p-6">

        {/* Business Name */}
        <h2 className="text-2xl font-bold text-gray-800">
          {name}
        </h2>

        {/* Category Badge */}
        <span className="inline-block mt-3 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          {category}
        </span>

        {/* Rating */}
        <div className="flex items-center mt-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`text-2xl ${
                star <= Math.round(rating)
                  ? "text-yellow-500"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}

          <span className="ml-2 text-gray-600 font-medium">
            ({rating.toFixed(1)})
          </span>
        </div>

        {/* Address */}
        <p className="mt-4 text-gray-600 flex items-start">
          <span className="mr-2">📍</span>
          {address}
        </p>

        {/* Buttons */}
        <div className="grid grid-cols-3 gap-2 mt-6">

          <a
            href={`tel:${phone}`}
            className="bg-green-600 hover:bg-green-700 text-white text-center py-2 rounded-lg transition"
          >
            📞
          </a>

          <a
            href={`https://wa.me/${phone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white text-center py-2 rounded-lg transition"
          >
            💬
          </a>

          <Link
            href={`/business/${id}`}
            className="bg-blue-600 hover:bg-blue-700 text-white text-center py-2 rounded-lg transition"
          >
            →
          </Link>

        </div>

      </div>
    </div>
  );
}