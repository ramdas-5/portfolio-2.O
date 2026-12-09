import { getSession } from "../_lib/auth.js";
import { sendJson } from "../_lib/http.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendJson(res, 405, { error: "Method not allowed" });
  }
  const session = getSession(req);
  return sendJson(res, 200, {
    authenticated: Boolean(session),
    email: session?.sub || null,
  });
}
