import { Router } from "express";
import { optionalAuthenticate } from "../../middleware/authenticate.js";
import { showProject } from "./browse.controller.js";

export const browseRoutes = Router();

browseRoutes.get("/:id", optionalAuthenticate, showProject);