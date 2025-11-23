import { Router } from "express";
import { validate } from "middleware/validate";
import { CreatePurchaseRequestSchema } from "./types";
import { CreatePurchaseRequest } from "./controller";

const router: Router = Router();

router.post("/", validate(CreatePurchaseRequestSchema), CreatePurchaseRequest);

export default router;
