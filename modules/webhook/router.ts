import { Router } from "express";
import { WebhookPayloadSchema } from "./types";
import { validate } from "middleware/validate";
import { HandleWebhookRequest } from "./controller";

const router: Router = Router();

router.post("/", validate(WebhookPayloadSchema), HandleWebhookRequest)

export default router
