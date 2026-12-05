import { parseListQuery, parseProjectId } from "./browse.schema.js";
import { getProject, listProjects } from "./browse.service.js";

export async function showProject(req, res) {
  res.json({ project: await getProject(parseProjectId(req.params.id), req.user) });
}

export async function showList(req, res) {
  res.json(await listProjects(parseListQuery(req.query)));
}