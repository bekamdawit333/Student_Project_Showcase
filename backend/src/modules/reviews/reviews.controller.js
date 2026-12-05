import * as reviewService from "./reviews.service.js";

export async function getReviewQueue(req, res, next) {
  try {
    const projects = await reviewService.getReviewQueue();
    res.json({ projects });
  } catch (error) {
    next(error);
  }
}

export async function approveProject(req, res, next) {
  try {
    const project = await reviewService.approveProject(
      req.user.id,
      req.params.id
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function rejectProject(req, res, next) {
  try {
    const project = await reviewService.rejectProject(
      req.user.id,
      req.params.id,
      req.body.reason
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function unpublishProject(req, res, next) {
  try {
    const project = await reviewService.unpublishProject(
      req.user.id,
      req.params.id,
      req.body.reason
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function getProjectDecisions(req, res, next) {
  try {
    const decisions = await reviewService.getProjectDecisions(req.params.id);
    res.json({ decisions });
  } catch (error) {
    next(error);
  }
}