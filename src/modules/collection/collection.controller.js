import { Router } from "express";
import * as service from "./collection.service.js";

const router = Router();

router.post("/books", service.createBooks);
router.post("/authors", service.createAuthors);
router.post("/logs/capped", service.createLogs);
router.post("/books/index", service.createIndex);

export default router;
