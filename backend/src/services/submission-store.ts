import { randomUUID } from "node:crypto";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

export async function saveSubmission(directory: string, collection: "enquiries" | "newsletter", values: Record<string, unknown>) {
  await mkdir(directory, { recursive: true });
  const { website: _website, ...details } = values;
  const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...details };
  await appendFile(path.join(directory, `${collection}.jsonl`), `${JSON.stringify(record)}\n`, { encoding: "utf8", mode: 0o600 });
  return record.id;
}
