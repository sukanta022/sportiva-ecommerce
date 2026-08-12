export default function ProductCardSkeleton() {
  return (
    <div className="animate-pulse">

      {/* Image */}
      <div className="aspect-square rounded-3xl bg-neutral-200" />

      {/* Category */}
      <div className="mt-5 h-3 w-20 rounded bg-neutral-200" />

      {/* Name */}
      <div className="mt-2 h-5 w-3/4 rounded bg-neutral-200" />

      {/* Rating */}
      <div className="mt-3 h-4 w-24 rounded bg-neutral-200" />

      {/* Price */}
      <div className="mt-3 h-5 w-20 rounded bg-neutral-200" />

    </div>
  );
}