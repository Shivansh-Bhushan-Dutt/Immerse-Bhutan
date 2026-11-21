import { Router } from "express";
import { enquirySchema, newsletterSchema } from "../validation/forms.js";
import { saveSubmission } from "../services/submission-store.js";

export function formRoutes(dataDirectory: string) {
  const router = Router();
  for (const [collection, schema] of [["enquiries", enquirySchema], ["newsletter", newsletterSchema]] as const) {
    router.post(`/${collection}`, async (request, response) => {
      const parsed = schema.safeParse(request.body);
      if (!parsed.success) {
        response.status(400).json({ message: "Please check the form details and your consent.", errors: parsed.error.flatten().fieldErrors });
        return;
      }
      const id = await saveSubmission(dataDirectory, collection, parsed.data);
      response.status(201).json({ id, message: "Your details have been saved." });
    });
  }
  return router;
}
