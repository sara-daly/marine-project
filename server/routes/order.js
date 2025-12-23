const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const User = require("../models/User");

router.post("/create", async (req, res) => {
  try {
    const { buyerID, artisanID, description, serviceType, quantity } = req.body;

    console.log("Order creation request:", { buyerID, artisanID, description, serviceType, quantity });

    if (!buyerID || !artisanID || !description) {
      console.error("Missing required fields:", { buyerID, artisanID, description });
      return res.status(400).json({ error: "Missing required fields: buyerID, artisanID, and description are required" });
    }

    const order = new Order({
      buyerID,
      artisanID,
      description,
      serviceType: serviceType || "product",
      quantity: quantity || 1,
    });

    await order.save();
    res.json({ message: "Order created successfully", order, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.put("/accept-order-by-artisan", async (req, res) => {
  try {
    const { orderID } = req.body;

    if (!orderID) {
      return res.status(400).json({ error: "Order ID is required" });
    }

    const order = await Order.findByIdAndUpdate(
      orderID,
      { status: "accepted", updatedAt: Date.now() },
      { new: true }
    ).populate("buyerID artisanID");

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (order.buyerID && order.artisanID) {
      await User.findByIdAndUpdate(
        order.buyerID._id,
        { $addToSet: { acceptedCompanies: order.artisanID._id } },
        { new: true }
      );
    }

    res.json({ message: "Order accepted", order, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.put("/reject-order-by-artisan", async (req, res) => {
  try {
    const { orderID } = req.body;

    if (!orderID) {
      return res.status(400).json({ error: "Order ID is required" });
    }

    const order = await Order.findByIdAndUpdate(
      orderID,
      { status: "rejected", updatedAt: Date.now() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ message: "Order rejected", order, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.put("/verify-done-by-user", async (req, res) => {
  try {
    const { orderID } = req.body;

    if (!orderID) {
      return res.status(400).json({ error: "Order ID is required" });
    }

    const order = await Order.findByIdAndUpdate(
      orderID,
      { status: "completed", updatedAt: Date.now() },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({ message: "Order completed", order, success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/get-orders-for-artisan/:artisanID", async (req, res) => {
  try {
    const { artisanID } = req.params;

    if (!artisanID) {
      return res.status(400).json({ error: "Artisan ID is required" });
    }

    const orders = await Order.find({ artisanID })
      .populate("artisanID", "fullName companyName phoneNumber")
      .populate("buyerID", "fullName phoneNumber");

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/get-orders-for-user/:userID", async (req, res) => {
  try {
    const { userID } = req.params;

    if (!userID) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const orders = await Order.find({ buyerID: userID })
      .populate("artisanID", "fullName companyName phoneNumber")
      .populate("buyerID", "fullName phoneNumber");

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

router.get("/get-pending-orders-for-artisan/:artisanID", async (req, res) => {
  try {
    const { artisanID } = req.params;

    if (!artisanID) {
      return res.status(400).json({ error: "Artisan ID is required" });
    }

    const orders = await Order.find({ artisanID, status: "pending" })
      .populate("artisanID", "fullName companyName phoneNumber")
      .populate("buyerID", "fullName phoneNumber");

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

module.exports = router;
