const express = require("express");
const { createNotification, getNotifications, markRead } = require("../controllers/notification.controller");
const { authMiddleware } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", createNotification);
router.get("/", getNotifications);
router.put("/:id/read", markRead);

module.exports = router;
