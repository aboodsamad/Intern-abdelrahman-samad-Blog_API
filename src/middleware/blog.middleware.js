import { application } from "express";
import { AppError } from "../utils/AppError.js";

export function checkId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("you have to enter the id ", 500);
  }
  req.params.id = id;
  next();
}

export function checkName(req, res, next) {
  const name = req.body.name ?? "";

  if (!name || typeof name !== "string" || !name.trim()) {
    throw new AppError("Name can not be empty", 400);
  }
  next();
}
export function checkEmial(req, res, next) {
  const email = req.body.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email))
    throw new AppError("Please Enter a valid Email", 400);
  next();
}

export function checkContent(req, res, next) {
  const content = req.body.content ?? "";
  if (!content || typeof content !== "string" || !content.trim()) {
    throw new AppError("content can not be null", 400);
  }
  next();
}

export function checkTitle(req, res, next) {
  const title = req.body.title ?? "";
  if (!title || typeof title !== "string" || !title.trim()) {
    throw new AppError("title can not be null", 400);
  }
  next();
}

export function checkAuthorName(req, res, next) {
  const author_name = req.body.author ?? "";
  if (!author_name || typeof author_name !== "string" || !author_name.trim()) {
    throw new AppError("author name can not be null", 400);
  }
  req.body.author = author_name;
  next();
}

export async function checkPostId(req, res, next) {
  const post_id = req.body.post_id ?? -1;
  if (post_id === -1) throw new AppError("post id can not be null", 500);
  next();
}

export async function checkAuthorId(req, res, next) {
  const author_id = req.body.author_id ?? -1;
  if (author_id === -1) throw new AppError("author id can not be null", 400);
  next();
}

export async function checkCategoryId(req, res, next) {
  const CategoryId = req.body.category_id ?? -1;
  if (CategoryId === -1) throw new AppError("category id can not be null", 500);
  next();
}

export function checkPagination(req, res, next) {
  const offset = Number(req.query.offset ?? 10);
  const limit = Number(req.query.limit ?? 0);
  if (!Number.isInteger(offset) || offset < 0)
    throw new AppError("offset can not be negative", 400);

  if (!Number.isInteger(limit) || limit < 1 || limit > 100)
    throw new AppError("limit must be from an integer from 1 to 100", 400);

  next();
}
