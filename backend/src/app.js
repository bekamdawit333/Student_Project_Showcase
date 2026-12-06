import express from "express";
import { errorHandler, notFound } from "./middleware/errorHandler.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { browseRoutes } from "./modules/browse/browse.routes.js";
import { userRoutes } from "./modules/users/users.routes.js";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Each member adds their routers here, for example:
app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/projects", browseRoutes);

// These two stay last.
app.use(notFound);
app.use(errorHandler);