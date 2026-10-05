const express = require("express");
const productRoutes = require("./productRoutes");
const categoryRoutes = require("./categoryRoutes");
const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sportiva API v1",
    });
});

router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);

module.exports = router;