const Product = require("../models/Product");

// ================= GET ALL PRODUCTS =================

const getProducts = async (req, res) => {

    try {

        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= ADD PRODUCT =================

const addProduct = async (req, res) => {

    try {

        const product = await Product.create({

            name: req.body.name,
            price: req.body.price,
            image: req.body.image,
            category: req.body.category,
            description: req.body.description

        });

        res.status(201).json({

            message: "Product Added Successfully",

            product

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
// ================= DELETE PRODUCT =================

const deleteProduct = async (req, res) => {

    try {

        await Product.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Product Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// ================= UPDATE PRODUCT =================

const updateProduct = async (req, res) => {

    try {

        const product = await Product.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true
            }

        );

        res.status(200).json({

            message: "Product Updated Successfully",

            product

        });

    } catch (error) {

        res.status(500).json({

            message: error.message

        });

    }

};
// ================= EXPORT =================

module.exports = {
    getProducts,
    addProduct,
    deleteProduct,
    updateProduct
};