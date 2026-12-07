import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";
import {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from "../controller/userController.js";

const router = express.Router();

// Auth routes (HttpOnly JWT cookie)
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/profile", authMiddleware, getProfile);

// User REST routes (Admin only)
router.get("/", authMiddleware, roleMiddleware("Admin"), getUsers);
router.post("/", authMiddleware, roleMiddleware("Admin"), createUser);
router.get("/:id", authMiddleware, roleMiddleware("Admin"), getUserById);
router.put("/:id", authMiddleware, roleMiddleware("Admin"), updateUser);
router.delete("/:id", authMiddleware, roleMiddleware("Admin"), deleteUser);

export default router;
