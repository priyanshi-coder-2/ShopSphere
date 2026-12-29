const Cart = require("../models/cart.model");
const Product = require("../models/product.model");

const buildCartResponse = (cart) => {
    const total = cart.items.reduce((sum, item) => {
        return sum + item.product.price * item.quantity;
    }, 0);

    return {
        _id: cart._id,
        user: cart.user,
        items: cart.items,
        total,
    };
};

const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({ user: req.user._id })
            .populate("items.product");

        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: [],
            });
        }

        return res.status(200).json(buildCartResponse(cart));

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch cart",
            error: error.message,
        });
    }
};

const addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer",
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        if (product.stock < quantity) {
            return res.status(400).json({
                message: "Insufficient stock",
            });
        }

        let cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            cart = await Cart.create({
                user: req.user._id,
                items: [],
            });
        }

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (existingItem) {
            const newQuantity = existingItem.quantity + quantity;

            if (newQuantity > product.stock) {
                return res.status(400).json({
                    message: "Insufficient stock",
                });
            }

            existingItem.quantity = newQuantity;
        } else {
            cart.items.push({
                product: productId,
                quantity,
            });
        }

        await cart.save();

        await cart.populate("items.product");

        return res.status(200).json(buildCartResponse(cart));

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add product to cart",
            error: error.message,
        });
    }
};

const updateCartItem = async (req, res) => {
    try {
        const { quantity } = req.body;
        const { productId } = req.params;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer",
            });
        }

        const cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        const item = cart.items.find(
            (item) => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart",
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found",
            });
        }

        if (quantity > product.stock) {
            return res.status(400).json({
                message: "Insufficient stock",
            });
        }

        item.quantity = quantity;

        await cart.save();
        await cart.populate("items.product");

        return res.status(200).json(buildCartResponse(cart));

    } catch (error) {
        return res.status(500).json({
            message: "Failed to update cart item",
            error: error.message,
        });
    }
};

const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;

        const cart = await Cart.findOne({ user: req.user._id });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found",
            });
        }

        const initialLength = cart.items.length;

        cart.items = cart.items.filter(
            (item) => item.product.toString() !== productId
        );

        if (cart.items.length === initialLength) {
            return res.status(404).json({
                message: "Product not found in cart",
            });
        }

        await cart.save();
        await cart.populate("items.product");

        return res.status(200).json(buildCartResponse(cart));

    } catch (error) {
        return res.status(500).json({
            message: "Failed to remove cart item",
            error: error.message,
        });
    }
};
module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
};