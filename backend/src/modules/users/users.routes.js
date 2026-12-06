import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.js";
import { requireRole } from "../../middleware/authorize.js";
import { changeRole, changeStatus } from "./users.controller.js";

export const userRoutes = Router();

const moderatorOnly = [authenticate, requireRole("MODERATOR")];

userRoutes.patch("/:id/role", moderatorOnly, changeRole);
userRoutes.patch("/:id/status", moderatorOnly, changeStatus);