const Coupon = require("../models/Coupon");

// Create Coupon
exports.createCoupon = async (req, res) => {
  try {
    const coupon = await Coupon.create(req.body);
    res.status(201).json(coupon);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Coupons
exports.getCoupons = async (req, res) => {
  try {
    const coupons = await Coupon.find();
    res.json(coupons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Apply Coupon
exports.applyCoupon = async (req, res) => {
  try {
    const { code, amount } = req.body;

    const coupon = await Coupon.findOne({
      code: code.toUpperCase(),
      active: true,
    });

    if (!coupon) {
      return res.status(404).json({
        message: "Invalid Coupon",
      });
    }

    if (new Date() > coupon.expiryDate) {
      return res.status(400).json({
        message: "Coupon Expired",
      });
    }

    if (amount < coupon.minAmount) {
      return res.status(400).json({
        message: `Minimum order amount is ₹${coupon.minAmount}`,
      });
    }

    const discount = (amount * coupon.discount) / 100;
    const finalAmount = amount - discount;

    res.json({
      discount,
      finalAmount,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
