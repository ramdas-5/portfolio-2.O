// Tiny helpers shared by the /api handlers. They work with both Vercel's Node
// functions and the Vite dev middleware (see vite.config.js), so the same code
// runs locally and in production.

export async function readJson(req) {
  if (req.body && typeof req.body === "object") return req.body
  if (typeof req.body === "string" && req.body.length) {
    try {
      return JSON.parse(req.body)
    } catch {
      return {}
    }
  }
  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString("utf8")
  if (!raw) return {}
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

export function sendJson(res, status, data) {
  res.statusCode = status
  res.setHeader("Content-Type", "application/json; charset=utf-8")
  res.setHeader("Cache-Control", "no-store")
  res.end(JSON.stringify(data))
}

export function methodNotAllowed(res, allow) {
  res.setHeader("Allow", allow.join(", "))
  return sendJson(res, 405, { error: "Method not allowed" })
}
