import { getAll } from "./controller";
import { Router } from "express";

const router: Router = Router()

router.get("/", getAll)

export default router
