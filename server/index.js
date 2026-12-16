import { createServer } from "node:http";
import { triageRequest } from "./triage.js";

const port = Number(process.env.PORT || 3001);

function sendJson(res, status, body) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

export const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") return sendJson(res, 200, { ok: true });
  if (req.method !== "POST" || req.url !== "/api/triage") return sendJson(res, 404, { error: "not found" });

  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > 10_000) return sendJson(res, 413, { error: "request too large" });
  }
  try {
    const body = JSON.parse(raw || "{}");
    return sendJson(res, 200, triageRequest(body));
  } catch (error) {
    return sendJson(res, 400, { error: error.message });
  }
});

if (import.meta.url === `file://${process.argv[1]}`) {
  server.listen(port, () => console.log(`Triage API listening on http://localhost:${port}`));
}
