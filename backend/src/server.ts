import { createApp } from "./app.js";
import { env } from "./config/env.js";

const server = createApp(env.DATA_DIR).listen(env.PORT, env.HOST, () => {
  console.log(`Immerse Bhutan API: http://${env.HOST}:${env.PORT}`);
});
server.on("error", (error) => {
  console.error("API could not start:", error.message);
  process.exit(1);
});
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
