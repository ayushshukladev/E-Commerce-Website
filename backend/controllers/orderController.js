
const Order = require("../model/Order");
const sendEmail = require("../utils/sendEmail");

// 1. Create Order
const createOrder = async (req, res) => {
    try {
        const { items, totalAmount, totalPrice, Address, address, paymentId } = req.body;
        const rawAddress = Address || address;
        const orderTotal = Number(totalAmount ?? totalPrice ?? 0);

        if (!items || items.length === 0 || !orderTotal || !rawAddress) {
            return res.status(400).json({
                message: "No items in the order"
            });
        }

        const normalizedItems = items.map((item) => ({
            productId: item.productId || item._id || item.id,
            quantity: Number(item.quantity ?? item.qty ?? 1),
            price: Number(item.price || 0),
        }));

        const normalizedAddress = {
            Fullname: rawAddress.Fullname || rawAddress.fullName || req.user.name,
            street: rawAddress.street || "",
            City: rawAddress.City || rawAddress.city || "",
            Postalcode: rawAddress.Postalcode || rawAddress.postalcode || "",
            country: rawAddress.country || "India",
        };

        const newOrder = await Order.create({
            user: req.user._id,
            items: normalizedItems,
            totalPrice: orderTotal,
            address: normalizedAddress,
            paymentId: paymentId || `STUDENT_BYPASS_${Date.now()}`,
        });

        try {
            const message = `Dear ${req.user.name},

Thank you for your order!

Order Details:
Order ID: ${newOrder._id}
Total Amount: ₹${orderTotal}

We will notify you once your order is shipped.

Best regards,
NetMart Team`;

            await sendEmail(
                req.user.email,
                "Order Confirmation",
                message
            );
        } catch (emailError) {
            console.error("Order confirmation email failed:", emailError.message);
        }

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
        })
            .populate("items.productId", "name price imageUrl")
            .sort({ createdAt: -1 });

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
            .populate("user", "name email")
            .populate("items.productId", "name price imageUrl")
            .sort({ createdAt: -1 });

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
