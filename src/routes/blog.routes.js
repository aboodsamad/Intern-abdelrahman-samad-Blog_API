import express from "express";
import { checkAuthorName, checkContent, checkEmial, checkName, checkPostId, checkTitle } from "../middleware/blog.middleware.js";
import {
  addAuthor,
  addCategory,
  addComment,
  addPost,
  getAuthor,
  getCategories,
  getComments,
  getFullPost,
  getPostCommnets,
  getPosts
} from "../controller/blog.controller.js";


const router = express.Router();

router.post("/addAuthor", checkName, checkEmial, addAuthor);
router.get("/getauthor", checkName, getAuthor);
router.post("/addcategory", checkName, addCategory);
router.get("/getcategory", getCategories);
router.post("/addpost", checkTitle,checkContent,addPost);
router.get("/getposts",getPosts);
router.post("/addcomment", checkAuthorName, checkContent, addComment);
router.get("/getcomments", getComments);
router.get("/getpostcomments", checkPostId, getPostCommnets);
router.get("/post/get",getFullPost);


export default router;
