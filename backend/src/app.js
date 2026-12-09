import express from "express";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

import { authRoutes } from "./modules/auth/auth.routes.js";
import projectRoutes from "./modules/projects/projects.routes.js";
import reviewRoutes from "./modules/reviews/reviews.routes.js";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Authentication routes
app.use("/auth", authRoutes);

// Project and review routes
app.use("/projects", projectRoutes);
app.use("/reviews", reviewRoutes);

// These two stay last.
app.use(notFound);
app.use(errorHandler);