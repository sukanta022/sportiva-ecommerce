export default function Loading() {
  return (
    <main className="min-h-screen bg-white">

      {/* Hero Skeleton */}
      <section className="bg-neutral-950 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="h-4 w-32 animate-pulse rounded bg-neutral-800" />

          <div className="mt-6 h-16 max-w-xl animate-pulse rounded-xl bg-neutral-800 sm:h-24" />

          <div className="mt-5 h-5 max-w-md animate-pulse rounded bg-neutral-800" />

          <div className="mt-8 h-12 w-40 animate-pulse rounded-full bg-neutral-800" />

        </div>
      </section>

      {/* Categories Skeleton */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-neutral-200" />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">

            {[...Array(6)].map((_, index) => (
              <div
                key={index}
                className="h-40 animate-pulse rounded-3xl bg-neutral-100"
              />
            ))}

          </div>

        </div>
      </section>

      {/* Products Skeleton */}
      <section className="bg-neutral-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="h-10 w-64 animate-pulse rounded bg-neutral-200" />

          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">

            {[...Array(4)].map((_, index) => (
              <div key={index}>

                <div className="aspect-square animate-pulse rounded-3xl bg-neutral-200" />

                <div className="mt-4 h-3 w-20 animate-pulse rounded bg-neutral-200" />

                <div className="mt-2 h-5 w-40 animate-pulse rounded bg-neutral-200" />

                <div className="mt-3 h-4 w-24 animate-pulse rounded bg-neutral-200" />

                <div className="mt-3 h-5 w-20 animate-pulse rounded bg-neutral-200" />

              </div>
            ))}

          </div>

        </div>
      </section>

    </main>
  );
}