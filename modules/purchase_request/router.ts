import { Router } from "express";
import { validate } from "middleware/validate";
import { CreatePurchaseRequestSchema, UpdatePurchaseRequestSchema } from "./types";
import { CreatePurchaseRequest, DeletePurchaseRequest, GetAllPurchaseRequest, GetOnePurchaseRequest, UpdatePurchaseRequest } from "./controller";

const router: Router = Router();

router.get("/", GetAllPurchaseRequest);
router.post("/", validate(CreatePurchaseRequestSchema), CreatePurchaseRequest);
router.get("/:id", GetOnePurchaseRequest);
router.put("/:id", validate(UpdatePurchaseRequestSchema), UpdatePurchaseRequest);
router.delete("/:id", DeletePurchaseRequest);

export default router;
