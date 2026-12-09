import { checkCredentials, createSessionToken, setSessionCookie } from "../_lib/auth.js";
import { readJson, sendJson } from "../_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  if (!process.env.SESSION_SECRET) {
    return sendJson(res, 500, {
      error: "SESSION_SECRET is not set on the server",
    });
  }

  const { email, password } = await readJson(req);
  if (!checkCredentials(email, password)) {
    return sendJson(res, 401, { error: "Invalid email or password" });
  }

  const token = createSessionToken(String(email).trim().toLowerCase());
  setSessionCookie(res, token);
  return sendJson(res, 200, { ok: true });
}
