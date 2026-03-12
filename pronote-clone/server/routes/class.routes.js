const express = require("express");
const {
  getClasses,
  createClass,
  updateClass,
  deleteClass
} = require("../controllers/class.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.get("/", getClasses);
router.post("/", roleCheck(["admin"]), createClass);
router.put("/:id", roleCheck(["admin"]), updateClass);
router.delete("/:id", roleCheck(["admin"]), deleteClass);

module.exports = router;
