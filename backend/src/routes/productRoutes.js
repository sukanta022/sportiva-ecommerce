const express = require("express");

const { createProduct, getProducts, getProductById, updateProduct} = require("../controllers/productController");

const router = express.Router();

router.route("/")
    .get(getProducts)
    .post(createProduct);

router.route("/:id")
    .get(getProductById)
    .patch(updateProduct);

module.exports = router;