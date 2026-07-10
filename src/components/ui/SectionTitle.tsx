type SectionTitleProps = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: SectionTitleProps) {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}