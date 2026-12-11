import { AppError } from "../../lib/errors.js";
import * as likesService from "./likes.service.js";

function getProjectId(value) {
  const id = Number(value);

  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "Project ID must be a positive integer",
      "id",
    );
  }

  return id;
}

export async function likeProject(req, res, next) {
  try {
    const result = await likesService.likeProject(
      getProjectId(req.params.id),
      req.user.id,
    );

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function unlikeProject(req, res, next) {
  try {
    const result = await likesService.unlikeProject(
      getProjectId(req.params.id),
      req.user.id,
    );

    res.json(result);
  } catch (error) {
    next(error);
  }
}
