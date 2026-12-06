import { parseLogin, parsePasswordChange, parseRegistration } from "./auth.schema.js";
import { changePassword, loginUser, logoutSession, registerUser } from "./auth.service.js";

export async function register(req, res) {
  const user = await registerUser(parseRegistration(req.body));
  res.status(201).json({ user });
}

export async function login(req, res) {
  res.json(await loginUser(parseLogin(req.body)));
}

export async function logout(req, res) {
  await logoutSession(req.sessionId);
  res.status(204).end();
}

export async function updatePassword(req, res) {
  await changePassword(req.user.id, req.sessionId, parsePasswordChange(req.body));
  res.status(204).end();
}