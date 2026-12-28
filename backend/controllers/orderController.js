
const Order = require("../model/Order");
const sendEmail = require("../utils/sendEmail");

// 1. Create Order
const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, Address, paymentId } = req.body;

        if (!items || items.length === 0 || !totalAmount || !Address) {
            return res.status(400).json({
                message: "No items in the order"
            });
        }

        const newOrder = await Order.create({
            user: req.user._id,
            items,
            totalPrice: totalAmount,
            address: Address,
            paymentId,
        });

        const message = `Dear ${req.user.name},

Thank you for your order!

Order Details:
Order ID: ${newOrder._id}
Total Amount: $${totalAmount}

We will notify you once your order is shipped.

Best regards,
NetMart Team`;

        await sendEmail(
            req.user.email,
            "Order Confirmation",
            message
        );

        res.status(201).json({
            message: "Order created successfully",
            order: newOrder
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 2. Get My Orders
const myorders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user._id
        }).populate("items.productId", "name price");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 3. Get All Orders (Admin)
const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({})
            .populate("user", "name email");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// 4. Update Order Status
const UpdateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        order.status = status;
        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};


// Export all controllers
module.exports = {
    createOrder,
    myorders,
    getOrders,
    UpdateOrderStatus
};
