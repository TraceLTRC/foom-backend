import { Router } from "express";
import { validate } from "middleware/validate";
import { CreatePurchaseRequestSchema, UpdatePurchaseRequestSchema } from "./types";
import { CreatePurchaseRequest, UpdatePurchaseRequest } from "./controller";

const router: Router = Router();

router.post("/", validate(CreatePurchaseRequestSchema), CreatePurchaseRequest);
router.put("/:id", validate(UpdatePurchaseRequestSchema), UpdatePurchaseRequest);

export default router;
