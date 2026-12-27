import { Router } from "express";
import * as service from "./log.service.js";

const router = Router();

router.post("/", service.addLog);

export default router;
