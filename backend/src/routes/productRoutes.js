
const express = require("express");

const {
    createProduct,
    getProducts,
    getProductById,
    getProductBySlug,
    updateProduct,
    deleteProduct,
} = require("../controllers/productController");

const router = express.Router();

router.route("/")
    .get(getProducts)
    .post(createProduct);


router.get("/slug/:slug", getProductBySlug);

router.route("/:id")
    .get(getProductById)
    .patch(updateProduct)
    .delete(deleteProduct);

module.exports = router;