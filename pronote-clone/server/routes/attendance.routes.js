const express = require("express");
const { recordAttendance, getAttendance, updateAttendance } = require("../controllers/attendance.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", roleCheck(["teacher", "admin"]), recordAttendance);
router.get("/", getAttendance);
router.put("/:id", roleCheck(["teacher", "admin"]), updateAttendance);

module.exports = router;
