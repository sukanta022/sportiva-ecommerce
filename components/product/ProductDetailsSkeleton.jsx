export default function ProductDetailsSkeleton() {
    return (
        <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-20">

            {/* Breadcrumb Skeleton */}
            <div className="mb-8 h-4 w-64 animate-pulse rounded bg-neutral-200" />

            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

                {/* Gallery Skeleton */}
                <div className="space-y-4">

                    <div className="aspect-square w-full animate-pulse rounded-3xl bg-neutral-200" />

                    <div className="grid grid-cols-4 gap-3">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="aspect-square animate-pulse rounded-2xl bg-neutral-200"
                            />
                        ))}
                    </div>

                </div>

                {/* Product Info Skeleton */}
                <div className="flex flex-col justify-center">

                    {/* Category */}
                    <div className="h-4 w-28 animate-pulse rounded bg-neutral-200" />

                    {/* Title */}
                    <div className="mt-4 space-y-3">
                        <div className="h-10 w-4/5 animate-pulse rounded bg-neutral-200" />
                        <div className="h-10 w-3/5 animate-pulse rounded bg-neutral-200" />
                    </div>

                    {/* Price */}
                    <div className="mt-7 flex gap-3">
                        <div className="h-9 w-28 animate-pulse rounded bg-neutral-200" />
                        <div className="h-6 w-20 animate-pulse rounded bg-neutral-200" />
                    </div>

                    {/* Description */}
                    <div className="mt-7 space-y-3">
                        <div className="h-4 w-full animate-pulse rounded bg-neutral-200" />
                        <div className="h-4 w-11/12 animate-pulse rounded bg-neutral-200" />
                        <div className="h-4 w-4/5 animate-pulse rounded bg-neutral-200" />
                    </div>

                    {/* Stock */}
                    <div className="mt-7 h-4 w-24 animate-pulse rounded bg-neutral-200" />

                    {/* Quantity */}
                    <div className="mt-7 h-12 w-36 animate-pulse rounded-2xl bg-neutral-200" />

                    {/* Actions */}
                    <div className="mt-8 flex gap-3">
                        <div className="h-14 flex-1 animate-pulse rounded-2xl bg-neutral-200" />
                        <div className="h-14 w-14 animate-pulse rounded-2xl bg-neutral-200" />
                    </div>

                </div>

            </div>

        </section>
    );
}