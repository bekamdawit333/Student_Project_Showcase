import express from "express";
import { errorHandler, notFound } from "./middleware/errorHandler.js";

import { authRoutes } from "./modules/auth/auth.routes.js";
import { userRoutes } from "./modules/users/users.routes.js";
import { browseRoutes } from "./modules/browse/browse.routes.js";
import { commentsRoutes } from "./modules/comments/comments.routes.js";
import { likesRoutes } from "./modules/likes/likes.routes.js";
import projectRoutes from "./modules/projects/projects.routes.js";
import reviewRoutes from "./modules/reviews/reviews.routes.js";
import { featuredRoutes } from "./modules/featured/featured.routes.js";

export const app = express();

app.disable("x-powered-by");
app.use(express.json({ limit: "100kb" }));

app.get("/health", (req, res) => res.json({ status: "ok" }));

// Accounts and moderator tools (Member 1)
app.use("/auth", authRoutes);
app.use("/users", userRoutes);

// Everything under /projects has several owners, so the ORDER below matters.
// Some of these routers call router.use(authenticate), which blocks a visitor
// on every request that reaches them, even when no route in them matches.
// A router that must stay open to visitors therefore goes before them.
//
// 1. Browsing (Member 1): GET /projects and GET /projects/:id, open to visitors.
//    GET /projects/mine is passed on to Member 2's router (see browse.routes.js).
app.use("/projects", browseRoutes);
// 2. Comments (Member 3): reading comments is open to visitors, so this comes
//    before the likes router, which requires sign-in for everything.
app.use("/projects", commentsRoutes);
// 3. Likes (Member 3): the whole router requires sign-in.
app.use("/projects", likesRoutes);
// 4. Own projects (Member 2): the whole router requires sign-in.
app.use("/projects", projectRoutes);

// Moderator review tools (Member 2)
app.use("/reviews", reviewRoutes);

// Featured project (Member 3)
app.use("/featured", featuredRoutes);

// These two stay last.
app.use(notFound);
app.use(errorHandler);
