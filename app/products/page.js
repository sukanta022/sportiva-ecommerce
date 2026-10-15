"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import ProductGrid from "@/components/product/ProductGrid";
import ProductToolbar from "@/components/product/ProductToolbar";
import ProductFilters from "@/components/product/ProductFilters";
import ProductSearch from "@/components/product/ProductSearch";
import ProductPagination from "@/components/product/ProductPagination";

import { getProducts } from "@/lib/api/products";
import { getCategories } from "@/lib/api/categories";

const PRODUCTS_PER_PAGE = 8;

export default function ProductsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const searchTerm = searchParams.get("search") || "";
  const selectedCategory = searchParams.get("category") || "All";
  const selectedPrice = searchParams.get("price") || "all";
  const sortBy = searchParams.get("sort") || "featured";
  const currentPage = Number(searchParams.get("page")) || 1;

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError("");

        const params = {
          page: currentPage,
          limit: PRODUCTS_PER_PAGE,
        };

        // Search
        if (searchTerm) {
          params.search = searchTerm;
        }

        // Category
        if (selectedCategory !== "All") {
          params.category = selectedCategory;
        }

        // Price
        if (selectedPrice === "under-50") {
          params.maxPrice = 50;
        }

        if (selectedPrice === "50-100") {
          params.minPrice = 50;
          params.maxPrice = 100;
        }

        if (selectedPrice === "100-plus") {
          params.minPrice = 100;
        }

        // Sorting
        if (sortBy === "price-low") {
          params.sort = "price_asc";
        }

        if (sortBy === "price-high") {
          params.sort = "price_desc";
        }

        const response = await getProducts(params);

        setProducts(response.data || []);

        setTotalProducts(response.pagination?.totalProducts || 0);

        setTotalPages(response.pagination?.totalPages || 1);
      } catch (error) {
        console.error("Failed to fetch products:", error);

        setProducts([]);
        setTotalProducts(0);
        setTotalPages(1);

        setError("Failed to load products. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [
    searchTerm,
    selectedCategory,
    selectedPrice,
    sortBy,
    currentPage,
  ]);

  // Fetch Categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getCategories();

        setCategories(response.data || []);
      } catch (error) {
        console.error("Failed to fetch categories:", error);

        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  // Update URL Query Parameters
  const updateQueryParams = ({
    search = searchTerm,
    category = selectedCategory,
    price = selectedPrice,
    sort = sortBy,
    page = 1,
  }) => {
    const params = new URLSearchParams();

    if (search) {
      params.set("search", search);
    }

    if (category !== "All") {
      params.set("category", category);
    }

    if (price !== "all") {
      params.set("price", price);
    }

    if (sort !== "featured") {
      params.set("sort", sort);
    }

    if (page > 1) {
      params.set("page", page);
    }

    const queryString = params.toString();

    router.push(
      queryString
        ? `/products?${queryString}`
        : "/products"
    );
  };

  return (
    <main className="min-h-screen bg-white">

      {/* Page Header */}
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-green-600">
            Explore Our Collection
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Shop All Sports
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-neutral-500 sm:text-base">
            Discover premium equipment, apparel and accessories
            designed to help you perform at your best.
          </p>

        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8 lg:py-16">

        {/* Search */}
        <div className="mx-auto mb-8 max-w-2xl">
          <ProductSearch
            searchTerm={searchTerm}
            onSearchChange={(value) => {
              updateQueryParams({
                search: value,
                page: 1,
              });
            }}
          />
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">

          {/* Filters */}
          <ProductFilters
            categories={categories}
            selectedCategory={selectedCategory}
            selectedPrice={selectedPrice}
            onCategoryChange={(value) => {
              updateQueryParams({
                category: value,
                page: 1,
              });
            }}
            onPriceChange={(value) => {
              updateQueryParams({
                price: value,
                page: 1,
              });
            }}
          />

          {/* Products */}
          <div>

            {/* Toolbar */}
            <ProductToolbar
              productCount={totalProducts}
              sortBy={sortBy}
              onSortChange={(value) => {
                updateQueryParams({
                  sort: value,
                  page: 1,
                });
              }}
              searchTerm={searchTerm}
            />

            {/* API Error */}
            {error ? (
              <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-red-200 bg-red-50">
                <div className="max-w-md px-6 text-center">

                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
                    <span className="text-xl font-black text-red-600">
                      !
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-black text-neutral-950">
                    Something went wrong
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-neutral-500">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-green-600 hover:shadow-lg"
                  >
                    Try Again
                  </button>

                </div>
              </div>
            ) : products.length > 0 ? (
              <>
                {/* Product Grid */}
                <ProductGrid
                  products={products}
                  loading={isLoading}
                />

                {/* Pagination */}
                <ProductPagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    updateQueryParams({
                      page,
                    });
                  }}
                />
              </>
            ) : (
              /* Empty State */
              <div className="flex min-h-[400px] items-center justify-center rounded-3xl border border-dashed border-neutral-300 bg-neutral-50">

                <div className="max-w-md px-6 text-center">

                  <h2 className="text-xl font-black text-neutral-950">
                    {isLoading
                      ? "Loading products..."
                      : searchTerm
                        ? `No results for "${searchTerm}"`
                        : "No products found"}
                  </h2>

                  {!isLoading && (
                    <p className="mt-2 text-sm leading-6 text-neutral-500">
                      {searchTerm
                        ? "Try searching for another sports product or changing your filters."
                        : "Try changing your category or price filter."}
                    </p>
                  )}

                  {!isLoading && searchTerm && (
                    <button
                      type="button"
                      onClick={() => {
                        updateQueryParams({
                          search: "",
                          page: 1,
                        });
                      }}
                      className="mt-5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      Clear Search
                    </button>
                  )}

                </div>

              </div>
            )}

          </div>

        </div>

      </section>

    </main>
  );
}