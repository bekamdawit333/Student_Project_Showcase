import { parseRegistration } from "./auth.schema.js";
import { registerUser } from "./auth.service.js";

export async function register(req, res) {
  const user = await registerUser(parseRegistration(req.body));
  res.status(201).json({ user });
}