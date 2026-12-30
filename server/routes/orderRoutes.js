const express = require("express");
const {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");
const requireRole = require("../middleware/roleMiddleware");

const router = express.Router();

router.post("/", createOrder);
router.get("/my", authMiddleware, getMyOrders);
router.get("/:id", authMiddleware, getOrderById);
router.patch("/:id/status", authMiddleware, requireRole("admin"), updateOrderStatus);
router.get("/", authMiddleware, requireRole("admin"), getAllOrders);
router.delete("/:id", authMiddleware, requireRole("admin"), deleteOrder);

module.exports = router;
