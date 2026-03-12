const express = require("express");
const {
  createTimetableItem,
  getTimetable,
  updateTimetableItem,
  deleteTimetableItem
} = require("../controllers/timetable.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.post("/", roleCheck(["teacher", "admin"]), createTimetableItem);
router.get("/", getTimetable);
router.put("/:id", roleCheck(["teacher", "admin"]), updateTimetableItem);
router.delete("/:id", roleCheck(["teacher", "admin"]), deleteTimetableItem);

module.exports = router;
