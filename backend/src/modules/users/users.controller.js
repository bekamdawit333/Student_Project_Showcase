import { parseRoleChange, parseStatusChange, parseUserId } from "./users.schema.js";
import { grantModerator, setAccountStatus } from "./users.service.js";

export async function changeRole(req, res) {
  const id = parseUserId(req.params.id);
  parseRoleChange(req.body);
  res.json({ user: await grantModerator(id) });
}

export async function changeStatus(req, res) {
  const id = parseUserId(req.params.id);
  const isActive = parseStatusChange(req.body);
  res.json({ user: await setAccountStatus(req.user.id, id, isActive) });
}