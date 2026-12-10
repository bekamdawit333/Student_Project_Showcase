import express from "express";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { browseRoutes } from "./modules/browse/browse.routes.js";
import { userRoutes } from "./modules/users/users.routes.js";
import { likesRoutes } from "./modules/likes/likes.routes.js";
import { commentsRoutes } from "./modules/comments/comments.routes.js";
import { featuredRoutes } from "./modules/featured/featured.routes.js";
export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Each member adds their routers here, for example:
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/projects", browseRoutes);
app.use("/projects", likesRoutes);
app.use("/projects", commentsRoutes);
app.use("/featured", featuredRoutes);
// These two stay last.
app.use(notFound);
app.use(errorHandler);
