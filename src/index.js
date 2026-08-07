import { onRequestGet, onRequestPost } from "../functions/api/submit.js";

const methodNotAllowed = () =>
  Response.json(
    { error: "method_not_allowed" },
    {
      status: 405,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/submit") {
      if (request.method === "POST") {
        return onRequestPost({ request, env });
      }
      if (request.method === "GET") {
        return onRequestGet();
      }
      return methodNotAllowed();
    }

    return env.ASSETS.fetch(request);
  },
};
