const Order = require("../models/Order");
const transporter = require("../config/email");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    if (req.body.email) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: req.body.email,
        subject: "Amazon Clone - Order Confirmation",
        html: `
          <h2>Thank you for your order!</h2>

          <p>Your order has been placed successfully.</p>

          <h3>Total Amount : ₹${order.total}</h3>

          <p>Status : ${order.status}</p>
        `,
      });
    }

    res.status(201).json(order);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// Get Orders
exports.getOrders = async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Order Status / Date
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, estimatedDelivery } = req.body;

    const updateFields = {};
    if (status !== undefined) updateFields.status = status;
    if (estimatedDelivery !== undefined) updateFields.estimatedDelivery = estimatedDelivery;

    const order = await Order.findByIdAndUpdate(
      id,
      updateFields,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
