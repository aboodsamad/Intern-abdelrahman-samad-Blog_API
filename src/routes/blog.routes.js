import express from "express";
import { checkContent, checkEmial, checkName, checkTitle } from "../middleware/blog.middleware.js";
import {
  addAuthor,
  addCategory,
  addPost,
  getAuthor,
  getCategories,
} from "../controller/blog.controller.js";

const router = express.Router();

router.post("/addAuthor", checkName, checkEmial, addAuthor);
router.get("/", checkName, getAuthor);
router.post("/addcategory", checkName, addCategory);
router.get("/getcategory", getCategories);
router.post("/addpost", checkTitle,checkContent,addPost);

export default router;
