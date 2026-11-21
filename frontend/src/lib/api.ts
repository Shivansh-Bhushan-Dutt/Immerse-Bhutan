export async function submitForm(endpoint: "enquiries" | "newsletter", body: Record<string, unknown>) {
  const response = await fetch(`/api/${endpoint}/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15000),
  });
  const result = await response.json().catch(() => null);
  if (!response.ok) throw new Error(result?.message || "We couldn't save your details. Please try again shortly.");
  return result as { id: string; message: string };
}
