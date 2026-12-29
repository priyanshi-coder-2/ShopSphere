
const express = require("express");
const router = express.Router();

const { placeOrder, getMyOrders } = require("../controllers/order.controller");
const { protect } = require("../middleware/auth.middleware");

// Place a new order (login required)
router.post("/", protect, placeOrder);
// Get logged-in user's orders
router.get("/my-orders", protect, getMyOrders);

module.exports = router;
