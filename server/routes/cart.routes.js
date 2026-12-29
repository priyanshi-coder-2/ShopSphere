const express = require("express");
const router = express.Router();

const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
} = require("../controllers/cart.controller");

const { protect } = require("../middleware/auth.middleware");

router.use(protect);

router.get("/", getCart);
router.post("/add", addToCart);
router.patch("/:productId", updateCartItem);
router.delete("/:productId", removeFromCart);

module.exports = router;