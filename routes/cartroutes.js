const express = require("express");

const router = express.Router();

const {
    getCart,
    addToCart,
    deleteCart
} = require("../controllers/cartController");

// Get Cart
router.get("/", getCart);

// Add To Cart
router.post("/", addToCart);

// Delete Cart Item
router.delete("/:id", deleteCart);

module.exports = router;