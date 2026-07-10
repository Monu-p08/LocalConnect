type Props = {
  title: string;
  value: string | number;
  icon: string;
};

export default function StatCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="rounded-2xl bg-white dark:bg-gray-900 shadow-lg p-6 border border-gray-200 dark:border-gray-800 hover:shadow-xl transition">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3 text-amber-500">
            {value}
          </h2>

        </div>

        <div className="w-16 h-16 rounded-2xl bg-amber-500 flex items-center justify-center text-3xl">
          {icon}
        </div>

      </div>

    </div>
  );
}