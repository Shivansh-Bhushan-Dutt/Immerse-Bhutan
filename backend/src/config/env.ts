import "dotenv/config";
import path from "node:path";
import { z } from "zod";

const config = z.object({
  HOST: z.string().default("127.0.0.1"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  DATA_DIR: z.string().default("./data"),
}).parse(process.env);

export const env = { ...config, DATA_DIR: path.resolve(config.DATA_DIR) };
