import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { login, logout, register, updatePassword } from "./auth.controller.js";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.post("/logout", authenticate, logout);
authRoutes.patch("/password", authenticate, updatePassword);