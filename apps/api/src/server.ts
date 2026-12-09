import { serve } from "@hono/node-server";
import { app } from "./app.js";

const port = Number(process.env.PORT ?? 3081);

serve({ fetch: app.fetch, port }, () => {
  console.log(`Work Learn API listening on http://localhost:${port}`);
});
