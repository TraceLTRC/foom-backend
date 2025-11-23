import { Router } from "express";
import { validate } from "middleware/validate";
import { CreatePurchaseRequestSchema, UpdatePurchaseRequestSchema } from "./types";
import { CreatePurchaseRequest, DeletePurchaseRequest, UpdatePurchaseRequest } from "./controller";

const router: Router = Router();

router.post("/", validate(CreatePurchaseRequestSchema), CreatePurchaseRequest);
router.put("/:id", validate(UpdatePurchaseRequestSchema), UpdatePurchaseRequest);
router.delete("/:id", DeletePurchaseRequest);

export default router;
