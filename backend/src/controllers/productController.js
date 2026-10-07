const mongoose = require("mongoose");
const Product = require("../models/Product");
const Category = require("../models/Category");

const createProduct = async (req, res, next) => {
    try {
        const { categoryId } = req.body;

        // Validate categoryId if provided
        if (categoryId) {
            if (!mongoose.isValidObjectId(categoryId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                });
            }

            const category = await Category.findOne({
                _id: categoryId,
                active: true,
            });

            if (!category) {
                return res.status(400).json({
                    success: false,
                    message: "Category not found or inactive",
                });
            }
        }

        const product = await Product.create(req.body);

        return res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product,
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A product with this slug already exists",
            });
        }

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid product data",
                errors: error.message,
            });
        }

        next(error);
    }
};

const getProducts = async (req, res, next) => {
    try {
        const { search, category, categoryId, minPrice, maxPrice, sort, page = 1, limit = 8 } = req.query;

        const filter = { active: true };

        // Search by product name
        if (search) {
            filter.name = {
                $regex: search,
                $options: "i",
            };
        }

        // Filter by category
        if (category) {
            filter.category = category;
        }

        if (categoryId) {
            if (!mongoose.isValidObjectId(categoryId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                });
            }

            filter.categoryId = categoryId;
        }
        // Filter by price range
        if (minPrice !== undefined || maxPrice !== undefined) {
            filter.price = {};

            if (minPrice !== undefined) {
                filter.price.$gte = Number(minPrice);
            }

            if (maxPrice !== undefined) {
                filter.price.$lte = Number(maxPrice);
            }
        }

        // Pagination
        const currentPage = Math.max(1, Number(page) || 1);
        const itemsPerPage = Math.min(
            100,
            Math.max(1, Number(limit) || 8)
        );

        const skip = (currentPage - 1) * itemsPerPage;

        // Sorting
        let sortOption = {
            createdAt: -1,
        };

        if (sort === "price_asc") {
            sortOption = { price: 1 };
        } else if (sort === "price_desc") {
            sortOption = { price: -1 };
        } else if (sort === "name_asc") {
            sortOption = { name: 1 };
        }

        const [products, totalProducts] = await Promise.all([
            Product.find(filter)
                .populate("categoryId", "name slug image")
                .sort(sortOption)
                .skip(skip)
                .limit(itemsPerPage)
                .lean(),

            Product.countDocuments(filter),
        ]);

        const formattedProducts = products.map((product) => {
            return {
                ...product,
                categoryId: product.categoryId?._id || null,
                categoryInfo: product.categoryId || null,
            };
        });

        res.status(200).json({
            success: true,
            data: formattedProducts,
            pagination: {
                currentPage,
                itemsPerPage,
                totalProducts,
                totalPages: Math.ceil(
                    totalProducts / itemsPerPage
                ),
            },
        });
    } catch (error) {
        next(error);
    }
};

const getProductById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        const product = await Product.findOne({
            _id: id,
            active: true,
        }).populate("categoryId", "name slug image");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        const productObject = product.toObject();

        productObject.categoryInfo = productObject.categoryId || null;
        productObject.categoryId = productObject.categoryId?._id || null;

        res.status(200).json({
            success: true,
            data: productObject,
        });
    } catch (error) {
        next(error);
    }
};

const getProductBySlug = async (req, res, next) => {
    try {
        const { slug } = req.params;

        const product = await Product.findOne({
            slug,
            active: true,
        }).populate("categoryId", "name slug image");

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        const productObject = product.toObject();

        productObject.categoryInfo =
            productObject.categoryId || null;

        productObject.categoryId =
            productObject.categoryId?._id || null;

        return res.status(200).json({
            success: true,
            data: productObject,
        });
    } catch (error) {
        next(error);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        const { id } = req.params;

        // 1. Validate MongoDB ObjectId
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        // 2. Only allow supported fields to be updated
        const allowedFields = [
            "name",
            "slug",
            "shortName",
            "category",
            "categoryId",
            "description",
            "price",
            "oldPrice",
            "discount",
            "stock",
            "images",
            "active",
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (
                Object.prototype.hasOwnProperty.call(
                    req.body,
                    field
                )
            ) {
                updates[field] = req.body[field];
            }
        }

        // Validate categoryId if it is being updated
        if (updates.categoryId) {
            if (!mongoose.isValidObjectId(updates.categoryId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid category ID",
                });
            }

            const category = await Category.findOne({
                _id: updates.categoryId,
                active: true,
            });

            if (!category) {
                return res.status(400).json({
                    success: false,
                    message: "Category not found or inactive",
                });
            }
        }

        // 3. Reject empty or unsupported update requests
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid product fields provided",
            });
        }

        // 4. Update product and run schema validators
        const product = await Product.findByIdAndUpdate(
            id,
            { $set: updates },
            {
                new: true,
                runValidators: true,
            }
        );

        // 5. Check whether product exists
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // 6. Return updated product
        return res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product,
        });
    } catch (error) {
        // Duplicate unique slug
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "A product with this slug already exists",
            });
        }

        // Invalid field values or data types
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid product data",
                errors: error.message,
            });
        }

        next(error);
    }
};


const deleteProduct = async (req, res, next) => {
    try {
        const { id } = req.params;

        // 1. Validate MongoDB ObjectId
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid product ID",
            });
        }

        // 2. Soft delete: deactivate the product
        const product = await Product.findOneAndUpdate(
            {
                _id: id,
                active: true,
            },
            {
                $set: {
                    active: false,
                },
            },
            {
                new: true,
                runValidators: true,
            }
        );

        // 3. Check whether an active product exists
        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        // 4. Return success response
        return res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: product,
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProductById,
    getProductBySlug,
    updateProduct,
    deleteProduct
};