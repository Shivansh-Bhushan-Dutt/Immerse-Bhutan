import express, { type ErrorRequestHandler } from "express";
import { formRoutes } from "./routes/forms.js";

export function createApp(dataDirectory: string) {
  const app = express();
  app.disable("x-powered-by");
  app.use((_request, response, next) => {
    response.setHeader("Cache-Control", "no-store");
    response.setHeader("X-Content-Type-Options", "nosniff");
    next();
  });
  app.use(express.json({ limit: "16kb" }));
  app.get("/api/health", (_request, response) => response.json({ status: "ok", service: "immerse-bhutan-api" }));
  app.use("/api", formRoutes(dataDirectory));
  app.use((_request, response) => response.status(404).json({ message: "API endpoint not found." }));
  const handleError: ErrorRequestHandler = (error, _request, response, _next) => {
    if (error.type === "entity.too.large") {
      response.status(413).json({ message: "Your message is too large." });
    } else if (error.type === "entity.parse.failed") {
      response.status(400).json({ message: "Please send valid JSON." });
    } else {
      console.error("Unable to save submission:", error.code || error.name || "Unknown error");
      response.status(500).json({ message: "We couldn't save your details. Please try again shortly." });
    }
  };
  app.use(handleError);
  return app;
}
