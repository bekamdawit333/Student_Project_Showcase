import { parseProjectId } from "./browse.schema.js";
import { getProject } from "./browse.service.js";

export async function showProject(req, res) {
  res.json({ project: await getProject(parseProjectId(req.params.id), req.user) });
}