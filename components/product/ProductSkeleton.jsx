export default function ProductSkeleton() {
    return (
        <div className="animate-pulse overflow-hidden rounded-3xl border border-neutral-200 bg-white">
            {/* Image */}
            <div className="aspect-square bg-neutral-200" />

            {/* Content */}
            <div className="space-y-4 p-5">
                {/* Category */}
                <div className="h-3 w-20 rounded bg-neutral-200" />

                {/* Product name */}
                <div className="space-y-2">
                    <div className="h-4 w-4/5 rounded bg-neutral-200" />
                    <div className="h-4 w-3/5 rounded bg-neutral-200" />
                </div>

                {/* Price */}
                <div className="h-5 w-24 rounded bg-neutral-200" />

                {/* Button */}
                <div className="h-10 w-full rounded-xl bg-neutral-200" />
            </div>
        </div>
    );
}