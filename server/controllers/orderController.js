const Order = require("../models/Order");
const User = require("../models/User");
const { notifyOrderConfirmed, notifyAdminNewProject } = require("../hooks/notificationHooks");

// Only these come from the request. Spreading req.body into Order.create let
// a visitor set any field the schema allows: status "completed",
// paymentStatus "paid", and a client id belonging to someone else, which put
// a fake paid order in the admin list and on a real customer's account. This
// route is deliberately open — people order without an account — so the
// whitelist is what stands between the form and the database.
const CLIENT_SETTABLE = [
  "clientName",
  "email",
  "phone",
  "items",
  "subtotal",
  "discount",
  "discountPercent",
  "total",
  "notes",
];

exports.createOrder = async (req, res) => {
  try {
    const orderData = {};
    for (const field of CLIENT_SETTABLE) {
      if (req.body[field] !== undefined) orderData[field] = req.body[field];
    }
    // status, paymentStatus and client keep their schema defaults. The first
    // two only ever change through PATCH /:id/status, which requires admin;
    // client is set here only from a verified session.
    if (req.userId) orderData.client = req.userId;
    const order = await Order.create(orderData);

    notifyAdminNewProject(order).catch((err) =>
      console.warn("Admin order notification failed:", err.message)
    );

    if (req.userId) {
      const user = await User.findById(req.userId);
      if (user) {
        notifyOrderConfirmed(user, order).catch((err) =>
          console.warn("Order notification failed:", err.message)
        );
      }
    }

    res.status(201).json({ message: "Order created successfully", order });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(", ") });
    }
    res.status(500).json({ message: "Failed to create order" });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const { status, client } = req.query;
    const filter = {};
    if (status && status !== "all") filter.status = status;
    if (client) filter.client = client;
    const orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ client: req.userId }).sort({ createdAt: -1 }).lean();
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).lean();
    if (!order) return res.status(404).json({ message: "Order not found" });

    const isOwner =
      (order.client && String(order.client) === String(req.userId)) ||
      (order.user && String(order.user) === String(req.userId));
    if (!isOwner) {
      const user = await User.findById(req.userId).select("role").lean();
      if (!user || !["admin", "creator"].includes(user.role)) {
        return res.status(403).json({ message: "Access denied." });
      }
    }

    res.json({ order });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch order" });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const update = {};
    if (status) update.status = status;
    if (paymentStatus) update.paymentStatus = paymentStatus;
    const order = await Order.findByIdAndUpdate(req.params.id, update, { new: true });
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order updated successfully", order });
  } catch (error) {
    res.status(500).json({ message: "Failed to update order" });
  }
};

/**
 * Remove an order. Admin only, one order at a time, by id.
 *
 * There was no way to remove an order at all, so a test order placed while
 * auditing the open POST /api/orders endpoint stayed in the production
 * database with no route able to reach it. Deletion is permanent: the
 * admin screen asks before calling this.
 */
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order deleted", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete order" });
  }
};
