const Order = require("../models/Order");


// ================= ORDER ANALYTICS =================

const getOrderAnalytics = async (req, res) => {

    try {

        const [summary] = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" },
                    totalOrders: { $sum: 1 }
                }
            }
        ]);

        const [monthlySales, ordersOverTime, topProducts, totalCustomers] = await Promise.all([
            Order.aggregate([
                { $match: { orderDate: { $type: "date" } } },
                {
                    $group: {
                        _id: {
                            year: { $year: "$orderDate" },
                            month: { $month: "$orderDate" }
                        },
                        revenue: { $sum: "$totalAmount" }
                    }
                },
                { $sort: { "_id.year": 1, "_id.month": 1 } },
                {
                    $project: {
                        _id: 0,
                        label: {
                            $concat: [
                                { $toString: "$_id.year" },
                                "-",
                                { $toString: "$_id.month" }
                            ]
                        },
                        revenue: 1
                    }
                }
            ]),
            Order.aggregate([
                { $match: { orderDate: { $type: "date" } } },
                {
                    $group: {
                        _id: {
                            year: { $year: "$orderDate" },
                            month: { $month: "$orderDate" }
                        },
                        orders: { $sum: 1 }
                    }
                },
                { $sort: { "_id.year": 1, "_id.month": 1 } },
                {
                    $project: {
                        _id: 0,
                        label: {
                            $concat: [
                                { $toString: "$_id.year" },
                                "-",
                                { $toString: "$_id.month" }
                            ]
                        },
                        orders: 1
                    }
                }
            ]),
            Order.aggregate([
                { $unwind: "$products" },
                { $match: { "products.product": { $ne: null } } },
                {
                    $group: {
                        _id: "$products.product",
                        quantity: { $sum: "$products.quantity" }
                    }
                },
                { $sort: { quantity: -1 } },
                { $limit: 5 },
                {
                    $lookup: {
                        from: "products",
                        localField: "_id",
                        foreignField: "_id",
                        as: "product"
                    }
                },
                { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
                {
                    $project: {
                        _id: 0,
                        productId: "$_id",
                        name: { $ifNull: ["$product.name", "Removed product"] },
                        quantity: 1
                    }
                }
            ]),
            Order.aggregate([
                { $match: { user: { $ne: null } } },
                { $group: { _id: "$user" } },
                { $count: "total" }
            ])
        ]);

        const totalRevenue = summary ? summary.totalRevenue : 0;
        const totalOrders = summary ? summary.totalOrders : 0;
        const customerCount = totalCustomers.length ? totalCustomers[0].total : 0;

        res.status(200).json({
            totalRevenue,
            totalOrders,
            averageOrderValue: totalOrders ? totalRevenue / totalOrders : 0,
            totalCustomers: customerCount,
            monthlySales,
            ordersOverTime,
            topProducts
        });

    } catch (error) {

        res.status(500).json({
            message: "Unable to load order analytics.",
            error: error.message
        });

    }

};


// ================= CREATE ORDER =================

const addOrder = async (req, res) => {

    try {

        const order = await Order.create(req.body);

        res.status(201).json(order);

    } 
    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};



// ================= GET ALL ORDERS =================

const getOrders = async (req, res) => {

    try {

        const orders = await Order.find()
            .populate("user")
            .populate("products.product")
            .sort({ orderDate: -1 });


        res.json(orders);

    } 
    catch (error) {

        res.status(500).json({
            message:error.message
        });

    }

};



// ================= UPDATE ORDER STATUS =================

const updateOrderStatus = async(req,res)=>{

    try{

        const order = await Order.findById(req.params.id);


        if(!order){

            return res.status(404).json({
                message:"Order not found"
            });

        }


        order.status = req.body.status;


        await order.save();


        res.json({

            message:"Status Updated",
            order

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// ================= DELETE ORDER =================

const deleteOrder = async(req,res)=>{

    try{

        await Order.findByIdAndDelete(req.params.id);


        res.json({

            message:"Order Deleted"

        });


    }
    catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {

    addOrder,
    getOrderAnalytics,
    getOrders,
    updateOrderStatus,
    deleteOrder

};
