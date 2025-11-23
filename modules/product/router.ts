import { Router } from "express";
import { getAll } from "./controller";

const router: Router = Router();

router.get("/", getAll)

export default router;
