import express from "express";
import { checkEmial, checkName } from "../middleware/blog.middleware.js";
import { addAuthor, getAuthor } from "../controller/blog.controller.js";

const router = express.Router();

router.post("/addAuthor", checkName,checkEmial, addAuthor);
router.get("/", checkName, getAuthor);

export default router;