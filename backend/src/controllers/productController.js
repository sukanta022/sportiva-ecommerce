const Product = require("../models/Product");

const createProduct = async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product,
        });
    } catch (error) {
        next(error);
    }
};

const getProducts = async (req, res, next) => {
    try {
        const {search, category, minPrice, maxPrice, sort, page = 1, limit = 8} = req.query;

        const filter = { active: true};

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
                .sort(sortOption)
                .skip(skip)
                .limit(itemsPerPage)
                .lean(),

            Product.countDocuments(filter),
        ]);

        res.status(200).json({
            success: true,
            data: products,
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

module.exports = {
    createProduct,
    getProducts,
};