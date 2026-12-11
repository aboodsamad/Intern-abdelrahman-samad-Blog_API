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
  checkPagination,
} from "../middleware/blog.middleware.js";
import {
  addAuthor,
  addCategory,
  addComment,
  addPost,
  deleteAuthor,
  deleteComment,
  deletePost,
  editPost,
  getAuthor,
  getAuthorPosts,
  getCategories,
  getComments,
  getFullPost,
  getPostCommnets,
  getPosts,
  getPostsAsPunch,
  getPostsByCategory,
} from "../controller/blog.controller.js";

const router = express.Router();

router.post("/author", checkName, checkEmial, addAuthor);
router.get("/author/:id", checkId, getAuthor);
router.delete("/author/:id", checkId, deleteAuthor);

router.post("/category", checkName, addCategory);
router.get("/category", getCategories);

router.post("/comment", checkContent, addComment);
router.get("/comments", getComments);
router.delete("/comment/:id", checkId, deleteComment);

router.get("/comment/getpost", checkPostId, getPostCommnets);

router.post("/post", checkTitle, checkContent, addPost);
router.get("/post/getall", getPosts);
router.get("/post", getFullPost);
router.get("/post/category", getPostsByCategory);
router.get("/post/author/:id", checkId, getAuthorPosts);
router.patch(
  "/post/:id",
  checkId,
  checkTitle,
  checkContent,
  checkAuthorId,
  checkCategoryId,
  editPost,
);
router.delete("/post/:id", checkId, deletePost);
router.get("/getposts", checkPagination, getPostsAsPunch);

export default router;
