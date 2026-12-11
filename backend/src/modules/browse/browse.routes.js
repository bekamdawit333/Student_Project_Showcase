import { Router } from "express";
import { optionalAuthenticate } from "../../middleware/authenticate.js";
import { showList, showProject } from "./browse.controller.js";

export const browseRoutes = Router();

// "/projects/mine" belongs to the projects router (Member 2, sign-in required).
// Without this, "mine" would be read here as a project id and fail with 400.
function leaveMineToProjectsRouter(req, res, next) {
  if (req.params.id === "mine") return next("route");
  next();
}

browseRoutes.get("/", optionalAuthenticate, showList);
browseRoutes.get("/:id", leaveMineToProjectsRouter, optionalAuthenticate, showProject);
