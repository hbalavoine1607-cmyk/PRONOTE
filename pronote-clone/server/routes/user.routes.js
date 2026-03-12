const express = require("express");
const {
  getUsers,
  getUser,
  updateUser,
  deleteUser
} = require("../controllers/user.controller");
const { authMiddleware, roleCheck } = require("../middleware/auth.middleware");

const router = express.Router();
router.use(authMiddleware);

router.get("/", roleCheck(["admin"]), getUsers);
router.get("/me", getUser);
router.put("/:id", roleCheck(["admin"]), updateUser);
router.delete("/:id", roleCheck(["admin"]), deleteUser);

module.exports = router;
