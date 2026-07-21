const Cart = require("../models/Cart");

// Get Cart
const getCart = async (req, res) => {

    try {

        const cart = await Cart.find()
            .populate("product");

        res.status(200).json(cart);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Add To Cart
const addToCart = async (req, res) => {

    try {

        const cart = await Cart.create({

            product: req.body.product,

            quantity: req.body.quantity

        });

        res.status(201).json(cart);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Delete Cart Item
const deleteCart = async (req, res) => {

    try {

        await Cart.findByIdAndDelete(req.params.id);

        res.json({
            message: "Cart Item Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {

    getCart,
    addToCart,
    deleteCart

};