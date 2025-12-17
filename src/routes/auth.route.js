import express from "express";
import { login } from "../controllers/auth.controller.js";
import { createUser } from "../controllers/createUser.controller.js";

const router = express.Router();

// 🔐 Login (Student / Faculty / Transport)
router.post("/login", login);

// 👤 Create User (Super Admin use)
router.post("/create-user", createUser);

export default router;
