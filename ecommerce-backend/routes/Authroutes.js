import express from "express";
import { signup, login, me, updateEmail, updatePassword, deleteAccount } from "../Controllers/AuthController.js";
import { authMiddleware } from "../middleware/Authmiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/me", authMiddleware, me);
router.put("/update-email", authMiddleware, updateEmail);
router.put("/update-password", authMiddleware, updatePassword);
router.delete("/delete-account", authMiddleware, deleteAccount);

export default router;
