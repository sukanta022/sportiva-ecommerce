"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined, CloseOutlined} from "@ant-design/icons";

import { products as initialProducts } from "@/data/products";
import AdminToolbar from "@/components/admin/AdminToolbar";
import AdminPagination from "@/components/admin/AdminPagination";

const initialForm = {
    name: "",
    slug: "",
    category: "",
    price: "",
    oldPrice: "",
    discount: "",
    shortName: "",
    description: "",
    stock: "",
};

const categories = [ "Football", "Cricket", "Running","Fitness"];

const PRODUCTS_PER_PAGE = 8;

export default function AdminProductsPage() {
    const [productList, setProductList] = useState(initialProducts);

    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const [isModalOpen, setIsModalOpen] = useState(false);

    const [editingProduct, setEditingProduct] = useState(null);

    const [formData, setFormData] = useState(initialForm);

    const [errors, setErrors] = useState({});

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");

    /*SEARCH + FILTER */

    const filteredProducts = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();

        return productList.filter((product) => {
            const matchesSearch =
                !normalizedSearch ||
                product.name
                    .toLowerCase()
                    .includes(normalizedSearch) ||
                product.slug
                    .toLowerCase()
                    .includes(normalizedSearch);

            const matchesCategory = category === "all" || product.category === category;

            return (matchesSearch && matchesCategory);
        });
    }, [productList, searchTerm, category]);

    /* PAGINATION*/

    const paginatedProducts = useMemo(() => {
        const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

        return filteredProducts.slice( startIndex, startIndex + PRODUCTS_PER_PAGE);
    }, [filteredProducts, currentPage]);

    /*SEARCH HANDLER */

    const handleSearchChange = (value) => {
        setSearchTerm(value);
        setCurrentPage(1);
    };

    /* CATEGORY HANDLER */

    const handleCategoryChange = (value) => {
        setCategory(value);
        setCurrentPage(1);
    };

    /*INPUT CHANGE */

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData((current) => ({...current, [name]: value,}));
        setErrors((current) => ({ ...current, [name]: "",}));
    };

    /* OPEN ADD MODAL */

    const openAddModal = () => {
        setEditingProduct(null);
        setFormData(initialForm);
        setErrors({});
        setSuccessMessage("");
        setIsModalOpen(true);
    };

    /*OPEN EDIT MODAL */

    const openEditModal = (product) => {
        setEditingProduct(product);

        setFormData({
            name: product.name || "",
            slug: product.slug || "",
            category: product.category || "",
            price: product.price ?? "",
            oldPrice: product.oldPrice ?? "",
            discount: product.discount ?? "",
            shortName: product.shortName || "",
            description: product.description || "",
            stock: product.stock ?? "",
        });

        setErrors({});
        setSuccessMessage("");
        setIsModalOpen(true);
    };

    /* CLOSE MODAL*/

    const closeModal = () => {
        if (isSubmitting) {
            return;
        }

        setIsModalOpen(false);
        setEditingProduct(null);
        setFormData(initialForm);
        setErrors({});
    };

    /* VALIDATION */

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Product name is required.";
        }

        if (!formData.slug.trim()) {
            newErrors.slug = "Slug is required.";
        }

        if (!formData.category) {
            newErrors.category = "Please select a category.";
        }

        if (!formData.price) {
            newErrors.price = "Price is required.";
        } else if (
            Number(formData.price) <= 0
        ) {
            newErrors.price = "Price must be greater than 0.";
        }

        if ( formData.oldPrice &&  Number(formData.oldPrice) <= 0) {
            newErrors.oldPrice = "Old price must be greater than 0.";
        }

        if (formData.discount && ( Number(formData.discount) < 0 || Number(formData.discount) > 100)) {
            newErrors.discount = "Discount must be between 0 and 100.";
        }

        if (!formData.shortName.trim()) {
            newErrors.shortName = "Short name is required.";
        }

        if (!formData.description.trim()) {
            newErrors.description = "Description is required.";
        }

        if (formData.stock === "") {
            newErrors.stock =  "Stock quantity is required.";
        } else if ( Number(formData.stock) < 0) {
            newErrors.stock = "Stock cannot be negative.";
        }

        return newErrors;
    };

    /* SUBMIT PRODUCT*/

    const handleSubmit = async (event) => {
        event.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setIsSubmitting(true);

        await new Promise((resolve) => setTimeout(resolve, 500));

        /* EDIT PRODUCT*/

        if (editingProduct) {
            const updatedProduct = {
                ...editingProduct,
                name: formData.name.trim(),
                slug: formData.slug
                    .trim()
                    .toLowerCase(),
                category: formData.category,
                price: Number(formData.price),
                oldPrice: formData.oldPrice
                    ? Number(formData.oldPrice)
                    : null,
                discount: formData.discount
                    ? Number(formData.discount)
                    : null,
                shortName: formData.shortName
                    .trim()
                    .toUpperCase(),
                description:
                    formData.description.trim(),
                stock: Number(formData.stock),
            };

            setProductList(
                (currentProducts) =>
                    currentProducts.map( (product) => product.slug === editingProduct.slug ? updatedProduct : product)
            );

            setSuccessMessage("Product updated successfully.");
        }

        /* ADD PRODUCT */

        else {
            const newProduct = {
                id: Date.now(),
                name: formData.name.trim(),
                slug: formData.slug.trim().toLowerCase(),
                category: formData.category,
                price: Number(formData.price),
                oldPrice: formData.oldPrice
                    ? Number(formData.oldPrice)
                    : null,
                discount: formData.discount
                    ? Number(formData.discount)
                    : null,
                shortName: formData.shortName
                    .trim()
                    .toUpperCase(),
                description:
                    formData.description.trim(),
                stock: Number(formData.stock),
                reviews: 0,
            };

            setProductList(
                (currentProducts) => [ newProduct,...currentProducts]
            );

            setCurrentPage(1);

            setSuccessMessage("Product added successfully.");
        }

        setIsSubmitting(false);
        setIsModalOpen(false);
        setEditingProduct(null);
        setFormData(initialForm);
        setErrors({});

        setTimeout(() => {
            setSuccessMessage("");
        }, 3000);
    };

    return (
        <main className="min-h-screen bg-neutral-100">

            {/*HEADER */}

            <div className="border-b border-neutral-200 bg-white">
                <div className="mx-auto max-w-7xl px-5 py-7 sm:px-8">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                                Management
                            </p>

                            <h1 className="mt-2 text-3xl font-black tracking-tight text-neutral-950">
                                Products
                            </h1>

                            <p className="mt-1 text-sm text-neutral-500">
                                Manage your store products and inventory.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={openAddModal}
                            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green-500 px-5 text-sm font-bold text-neutral-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-green-400 hover:shadow-md"
                        >
                            <PlusOutlined />
                            Add Product
                        </button>

                    </div>

                </div>
            </div>

            {/* CONTENT */}

            <section className="mx-auto max-w-7xl px-5 py-7 sm:px-8">

                {/* Success Message */}

                {successMessage && (
                    <div className="mb-5 flex items-center justify-between rounded-xl border border-green-200 bg-green-50 px-4 py-3 shadow-sm">

                        <p className="text-sm font-semibold text-green-700">
                            {successMessage}
                        </p>

                        <button
                            type="button"
                            onClick={() =>
                                setSuccessMessage("")
                            }
                            className="cursor-pointer text-green-600 transition-colors hover:text-green-800"
                            aria-label="Close success message"
                        >
                            <CloseOutlined />
                        </button>

                    </div>
                )}

                {/*  TOOLBAR */}

                <AdminToolbar
                    search={{
                        value: searchTerm,
                        onChange: handleSearchChange,
                        placeholder: "Search products...",
                    }}
                    filter={{
                        value: category,
                        onChange: handleCategoryChange,
                        options: [
                            { label: "All Categories",value: "all"},
                            ...categories.map( (item) => ({label: item, value: item}) )
                        ],
                    }}
                    totalItems={ filteredProducts.length}
                    totalLabel="products"
                />

                {/* PRODUCT TABLE */}

                <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">

                    {/* Desktop */}

                    <div className="hidden overflow-x-auto md:block">

                        <table className="w-full">

                            <thead>
                                <tr className="border-b border-neutral-200 bg-neutral-50">

                                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-neutral-400">
                                        Product
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-neutral-400">
                                        Category
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-neutral-400">
                                        Price
                                    </th>

                                    <th className="px-6 py-4 text-left text-xs font-bold uppercase tracking-wider text-neutral-400">
                                        Stock
                                    </th>

                                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-neutral-400">
                                        Actions
                                    </th>

                                </tr>
                            </thead>

                            <tbody className="divide-y divide-neutral-100">

                                {paginatedProducts.length >
                                0 ? (
                                    paginatedProducts.map(
                                        (product) => (
                                            <tr
                                                key={ product.slug}
                                                className="transition-colors hover:bg-neutral-50"
                                            >

                                                {/* Product */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-4">

                                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-200 to-green-500">
                                                            <span className="text-sm font-black italic text-neutral-950">
                                                                { product.shortName}
                                                            </span>
                                                        </div>

                                                        <div className="min-w-0">

                                                            <p className="truncate text-sm font-bold text-neutral-950">
                                                                {product.name}
                                                            </p>

                                                            <p className="mt-0.5 text-xs text-neutral-400">
                                                                {product.slug}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </td>

                                                {/* Category */}

                                                <td className="px-6 py-4">

                                                    <span className="inline-flex rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-neutral-600">
                                                        { product.category}
                                                    </span>

                                                </td>

                                                {/* Price */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center gap-2">

                                                        <span className="text-sm font-black text-neutral-950">
                                                            $ {product.price}
                                                        </span>

                                                        {product.oldPrice && (
                                                            <span className="text-xs text-neutral-400 line-through">
                                                                ${ product.oldPrice}
                                                            </span>
                                                        )}

                                                    </div>

                                                </td>

                                                {/* Stock */}

                                                <td className="px-6 py-4">

                                                    <span className="inline-flex items-center gap-2 text-xs font-bold">

                                                        <span
                                                            className={`h-2 w-2 rounded-full ${Number(product.stock)> 0 ? "bg-green-500": "bg-red-500" }`}
                                                        />

                                                        <span
                                                            className={
                                                                Number(
                                                                    product.stock
                                                                ) >
                                                                0
                                                                    ? "text-green-600"
                                                                    : "text-red-500"
                                                            }
                                                        >
                                                            {Number(
                                                                product.stock
                                                            ) >
                                                            0
                                                                ? `${product.stock} in stock`
                                                                : "Out of stock"}
                                                        </span>

                                                    </span>

                                                </td>

                                                {/* Actions */}

                                                <td className="px-6 py-4">

                                                    <div className="flex items-center justify-end gap-2">

                                                        <Link
                                                            href={`/products/${product.slug}`}
                                                            target="_blank"
                                                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                                                            aria-label={`View ${product.name}`}
                                                        >
                                                            <EyeOutlined />
                                                        </Link>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                openEditModal(
                                                                    product
                                                                )
                                                            }
                                                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-green-50 hover:text-green-600"
                                                            aria-label={`Edit ${product.name}`}
                                                        >
                                                            <EditOutlined />
                                                        </button>

                                                        <button
                                                            type="button"
                                                            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-50 hover:text-red-500"
                                                            aria-label={`Delete ${product.name}`}
                                                        >
                                                            <DeleteOutlined />
                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>
                                        )
                                    )
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-6 py-16 text-center"
                                        >
                                            <p className="text-sm font-bold text-neutral-700">
                                                No products found
                                            </p>

                                            <p className="mt-1 text-xs text-neutral-400">
                                                Try changing your search or filter.
                                            </p>
                                        </td>
                                    </tr>
                                )}

                            </tbody>

                        </table>

                    </div>

                    {/* Mobile */}

                    <div className="divide-y divide-neutral-100 md:hidden">

                        {paginatedProducts.length >
                        0 ? (
                            paginatedProducts.map(
                                (product) => (
                                    <div
                                        key={
                                            product.slug
                                        }
                                        className="p-4"
                                    >

                                        <div className="flex items-start gap-3">

                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-green-200 to-green-500">
                                                <span className="text-sm font-black italic text-neutral-950">
                                                    {
                                                        product.shortName
                                                    }
                                                </span>
                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <p className="truncate text-sm font-bold text-neutral-950">
                                                    {
                                                        product.name
                                                    }
                                                </p>

                                                <p className="mt-1 text-xs text-neutral-400">
                                                    {
                                                        product.category
                                                    }
                                                </p>

                                            </div>

                                            <span className="text-sm font-black text-neutral-950">
                                                $
                                                {
                                                    product.price
                                                }
                                            </span>

                                        </div>

                                        <div className="mt-4 flex items-center justify-between">

                                            <span className="inline-flex items-center gap-2 text-xs font-bold">

                                                <span
                                                    className={`h-2 w-2 rounded-full ${
                                                        Number(
                                                            product.stock
                                                        ) >
                                                        0
                                                            ? "bg-green-500"
                                                            : "bg-red-500"
                                                    }`}
                                                />

                                                <span
                                                    className={
                                                        Number(
                                                            product.stock
                                                        ) >
                                                        0
                                                            ? "text-green-600"
                                                            : "text-red-500"
                                                    }
                                                >
                                                    {Number(
                                                        product.stock
                                                    ) >
                                                    0
                                                        ? `${product.stock} in stock`
                                                        : "Out of stock"}
                                                </span>

                                            </span>

                                            <div className="flex items-center gap-2">

                                                <Link
                                                    href={`/products/${product.slug}`}
                                                    target="_blank"
                                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
                                                    aria-label={`View ${product.name}`}
                                                >
                                                    <EyeOutlined />
                                                </Link>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        openEditModal(
                                                            product
                                                        )
                                                    }
                                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-green-50 hover:text-green-600"
                                                    aria-label={`Edit ${product.name}`}
                                                >
                                                    <EditOutlined />
                                                </button>

                                                <button
                                                    type="button"
                                                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-neutral-500 transition-colors hover:bg-red-50 hover:text-red-500"
                                                    aria-label={`Delete ${product.name}`}
                                                >
                                                    <DeleteOutlined />
                                                </button>

                                            </div>

                                        </div>

                                    </div>
                                )
                            )
                        ) : (
                            <div className="px-5 py-16 text-center">

                                <p className="text-sm font-bold text-neutral-700">
                                    No products found
                                </p>

                                <p className="mt-1 text-xs text-neutral-400">
                                    Try changing your search or filter.
                                </p>

                            </div>
                        )}

                    </div>

                    {/* =========================
                        PAGINATION
                    ========================== */}

                    <AdminPagination
                        currentPage={currentPage}
                        totalItems={filteredProducts.length}
                        itemsPerPage={PRODUCTS_PER_PAGE}
                        onPageChange={setCurrentPage}
                    />
                </div>

            </section>

            {/* =========================
                ADD / EDIT MODAL
            ========================== */}

            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-neutral-950/50 p-4 backdrop-blur-sm">

                    <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

                        {/* Modal Header */}

                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-100 bg-white px-6 py-5 sm:px-8">

                            <div>

                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-600">
                                    Product Management
                                </p>

                                <h2 className="mt-1 text-xl font-black text-neutral-950">
                                    {editingProduct
                                        ? "Edit Product"
                                        : "Add New Product"}
                                </h2>

                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                disabled={
                                    isSubmitting
                                }
                                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-50"
                                aria-label="Close modal"
                            >
                                <CloseOutlined />
                            </button>

                        </div>

                        {/* Form */}

                        <form
                            onSubmit={
                                handleSubmit
                            }
                            className="space-y-6 px-6 py-6 sm:px-8"
                        >

                            {/* Basic Information */}

                            <div>

                                <h3 className="text-sm font-black text-neutral-950">
                                    Basic Information
                                </h3>

                                <p className="mt-1 text-xs text-neutral-400">
                                    Enter the main details of your product.
                                </p>

                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">

                                <FormField
                                    label="Product Name"
                                    name="name"
                                    value={
                                        formData.name
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.name
                                    }
                                    placeholder="e.g. Professional Football"
                                />

                                <FormField
                                    label="Slug"
                                    name="slug"
                                    value={
                                        formData.slug
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.slug
                                    }
                                    placeholder="e.g. professional-football"
                                />

                                {/* Category */}

                                <div>

                                    <label className="mb-2 block text-xs font-bold text-neutral-700">
                                        Category
                                    </label>

                                    <select
                                        name="category"
                                        value={
                                            formData.category
                                        }
                                        onChange={
                                            handleInputChange
                                        }
                                        className={`h-11 w-full cursor-pointer rounded-xl border bg-neutral-50 px-3 text-sm font-medium text-neutral-950 outline-none transition-all focus:bg-white focus:ring-4 focus:ring-green-500/10 ${
                                            errors.category
                                                ? "border-red-300 focus:border-red-400"
                                                : "border-neutral-200 focus:border-green-500"
                                        }`}
                                    >

                                        <option value="">
                                            Select category
                                        </option>

                                        {categories.map(
                                            (
                                                categoryItem
                                            ) => (
                                                <option
                                                    key={
                                                        categoryItem
                                                    }
                                                    value={
                                                        categoryItem
                                                    }
                                                >
                                                    {
                                                        categoryItem
                                                    }
                                                </option>
                                            )
                                        )}

                                    </select>

                                    {errors.category && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {
                                                errors.category
                                            }
                                        </p>
                                    )}

                                </div>

                                <FormField
                                    label="Short Name"
                                    name="shortName"
                                    value={
                                        formData.shortName
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.shortName
                                    }
                                    placeholder="e.g. FB"
                                    maxLength={4}
                                />

                            </div>

                            {/* Pricing */}

                            <div className="border-t border-neutral-100 pt-6">

                                <h3 className="text-sm font-black text-neutral-950">
                                    Pricing
                                </h3>

                                <p className="mt-1 text-xs text-neutral-400">
                                    Set the product pricing and discount.
                                </p>

                            </div>

                            <div className="grid gap-5 sm:grid-cols-3">

                                <FormField
                                    label="Price"
                                    name="price"
                                    type="number"
                                    value={
                                        formData.price
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.price
                                    }
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />

                                <FormField
                                    label="Old Price"
                                    name="oldPrice"
                                    type="number"
                                    value={
                                        formData.oldPrice
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.oldPrice
                                    }
                                    placeholder="0.00"
                                    min="0"
                                    step="0.01"
                                />

                                <FormField
                                    label="Discount (%)"
                                    name="discount"
                                    type="number"
                                    value={
                                        formData.discount
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.discount
                                    }
                                    placeholder="0"
                                    min="0"
                                    max="100"
                                />

                            </div>

                            {/* Inventory */}

                            <div className="border-t border-neutral-100 pt-6">

                                <h3 className="text-sm font-black text-neutral-950">
                                    Inventory
                                </h3>

                                <p className="mt-1 text-xs text-neutral-400">
                                    Set the available stock quantity.
                                </p>

                            </div>

                            <div className="max-w-xs">

                                <FormField
                                    label="Stock Quantity"
                                    name="stock"
                                    type="number"
                                    value={
                                        formData.stock
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    error={
                                        errors.stock
                                    }
                                    placeholder="0"
                                    min="0"
                                />

                            </div>

                            {/* Description */}

                            <div className="border-t border-neutral-100 pt-6">

                                <h3 className="text-sm font-black text-neutral-950">
                                    Description
                                </h3>

                                <p className="mt-1 text-xs text-neutral-400">
                                    Add a short description for the product.
                                </p>

                            </div>

                            <div>

                                <textarea
                                    name="description"
                                    value={
                                        formData.description
                                    }
                                    onChange={
                                        handleInputChange
                                    }
                                    rows={4}
                                    placeholder="Describe your product..."
                                    className={`w-full resize-none rounded-xl border bg-neutral-50 px-4 py-3 text-sm font-medium text-neutral-950 outline-none transition-all placeholder:text-neutral-400 focus:bg-white focus:ring-4 focus:ring-green-500/10 ${
                                        errors.description
                                            ? "border-red-300 focus:border-red-400"
                                            : "border-neutral-200 focus:border-green-500"
                                    }`}
                                />

                                {errors.description && (
                                    <p className="mt-1.5 text-xs font-medium text-red-500">
                                        {
                                            errors.description
                                        }
                                    </p>
                                )}

                            </div>

                            {/* Actions */}

                            <div className="flex flex-col-reverse gap-3 border-t border-neutral-100 pt-6 sm:flex-row sm:justify-end">

                                <button
                                    type="button"
                                    onClick={
                                        closeModal
                                    }
                                    disabled={
                                        isSubmitting
                                    }
                                    className="h-11 cursor-pointer rounded-xl border border-neutral-200 px-5 text-sm font-bold text-neutral-600 transition-all hover:bg-neutral-100 hover:text-neutral-950 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        isSubmitting
                                    }
                                    className="h-11 cursor-pointer rounded-xl bg-green-500 px-6 text-sm font-bold text-neutral-950 shadow-sm transition-all hover:bg-green-400 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {isSubmitting
                                        ? "Saving..."
                                        : editingProduct
                                            ? "Save Changes"
                                            : "Add Product"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>
            )}

        </main>
    );
}

/* =========================
   REUSABLE FORM FIELD
========================= */

function FormField({
    label,
    name,
    value,
    onChange,
    error,
    type = "text",
    placeholder,
    min,
    max,
    step,
    maxLength,
}) {
    return (
        <div>

            <label className="mb-2 block text-xs font-bold text-neutral-700">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                min={min}
                max={max}
                step={step}
                maxLength={maxLength}
                className={`h-11 w-full rounded-xl border bg-neutral-50 px-3 text-sm font-medium text-neutral-950 outline-none transition-all placeholder:text-neutral-400 focus:bg-white focus:ring-4 focus:ring-green-500/10 ${
                    error
                        ? "border-red-300 focus:border-red-400"
                        : "border-neutral-200 focus:border-green-500"
                }`}
            />

            {error && (
                <p className="mt-1.5 text-xs font-medium text-red-500">
                    {error}
                </p>
            )}

        </div>
    );
}
