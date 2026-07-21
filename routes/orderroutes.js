const express = require("express");

const router = express.Router();


const {
    addOrder,
    getOrderAnalytics,
    getOrders,
    updateOrderStatus,
    deleteOrder

} = require("../controllers/orderController");



// Create Order

router.post("/", addOrder);


// Get All Orders

router.get("/analytics", getOrderAnalytics);

router.get("/", getOrders);


// Update Status

router.put("/:id", updateOrderStatus);


// Delete Order

router.delete("/:id", deleteOrder);



module.exports = router;
