import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { login, logout, register } from "./auth.controller.js";

export const authRoutes = Router();

authRoutes.post("/register", register);
authRoutes.post("/login", login);
authRoutes.post("/logout", authenticate, logout);