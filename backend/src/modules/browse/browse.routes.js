import { Router } from "express";
import { optionalAuthenticate } from "../../middleware/authenticate.js";
import { showList, showProject } from "./browse.controller.js";

export const browseRoutes = Router();

browseRoutes.get("/", optionalAuthenticate, showList);
browseRoutes.get("/:id", optionalAuthenticate, showProject);