import { Router } from "express";
import * as service from "./book.service.js";

const router = Router();

router.post("/", service.addBook);
router.post("/batch", service.addBooks);
router.patch("/:title", service.updateBook);
router.get("/title", service.findByTitle);
router.get("/year", service.findByYear);
router.get("/genre", service.findByGenre);
router.get("/skip-limit", service.skipLimit);
router.get("/year-integer", service.yearInteger);
router.get("/exclude-genres", service.excludeGenres);
router.delete("/before-year", service.deleteBeforeYear);
router.get("/aggregate1", service.aggregate1);
router.get("/aggregate2", service.aggregate2);
router.get("/aggregate3", service.aggregate3);
router.get("/aggregate4", service.aggregate4);

export default router;
