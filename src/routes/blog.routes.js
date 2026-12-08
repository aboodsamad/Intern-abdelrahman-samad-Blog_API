import express from "express";
import {
  checkAuthorId,
  checkAuthorName,
  checkCategoryId,
  checkContent,
  checkEmial,
  checkId,
  checkName,
  checkPostId,
  checkTitle,
} from "../middleware/blog.middleware.js";
import {
  addAuthor,
  addCategory,
  addComment,
  addPost,
  deletePost,
  editPost,
  getAuthor,
  getAuthorPosts,
  getCategories,
  getComments,
  getFullPost,
  getPostCommnets,
  getPosts,
  getPostsByCategory,
} from "../controller/blog.controller.js";

const router = express.Router();

router.post("/author/add", checkName, checkEmial, addAuthor);
router.get("/author/get", checkName, getAuthor);
router.post("/category/add", checkName, addCategory);
router.get("/category/get", getCategories);
router.post("/post/add", checkTitle, checkContent, addPost);
router.get("/post/getall", getPosts);
router.post("/comment/add", checkAuthorName, checkContent, addComment);
router.get("/comment/get", getComments);
router.get("/comment/getpost", checkPostId, getPostCommnets);
router.get("/post/get", getFullPost);
router.get("/post/category", getPostsByCategory);
router.get("/post/author", checkAuthorName, getAuthorPosts);
router.patch("/post/:id",checkId, checkTitle, checkContent, checkAuthorId, checkCategoryId, editPost);
router.delete("/post/:id", checkId, deletePost);

export default router;
