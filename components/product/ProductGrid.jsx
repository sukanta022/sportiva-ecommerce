import ProductCard from "./ProductCard";
import ProductSkeletonGrid from "./ProductSkeletonGrid";

export default function ProductGrid({ products, loading = false }) {
  if (loading) {
    return <ProductSkeletonGrid count={8} />;
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-x-6">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
        />
      ))}
    </div>
  );
}