type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <span
      className="
        inline-flex
        items-center
        rounded-full
        bg-amber-500
        text-black
        px-3
        py-1
        text-sm
        font-semibold
      "
    >
      {children}
    </span>
  );
}