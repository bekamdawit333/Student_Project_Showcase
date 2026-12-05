import * as projectService from "./projects.service.js";

export async function createProject(req, res, next) {
  try {
    const project = await projectService.createProject(req.user.id, req.body);
    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
}

export async function listMyProjects(req, res, next) {
  try {
    const result = await projectService.listMyProjects(req.user.id, req.query);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function getProject(req, res, next) {
  try {
    const project = await projectService.getProject(
      req.user.id,
      req.user.role,
      req.params.id
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await projectService.updateProject(
      req.user.id,
      req.params.id,
      req.body
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function deleteProject(req, res, next) {
  try {
    await projectService.deleteProject(req.user.id, req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
}

export async function submitProject(req, res, next) {
  try {
    const project = await projectService.submitProject(
      req.user.id,
      req.params.id
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export async function withdrawProject(req, res, next) {
  try {
    const project = await projectService.withdrawProject(
      req.user.id,
      req.params.id
    );
    res.json(project);
  } catch (error) {
    next(error);
  }
}