import {
  checkEmial,
  checkId,
  checkName,
} from "../middleware/blog.middleware.js";
import * as service from "../services/blog.service.js";
import { AppError } from "../utils/AppError.js";

export async function addAuthor(req, res) {
  const { name, email } = req.body;
  const author = await service.addAuthor(name, email);
  console.log(author);
  return res.status(201).json(author);
}

export async function getAuthor(req, res) {
  const name = req.body.name;
  const author = await service.getAuthor(name);
  return res.status(200).json(author);
}

export async function addCategory(req, res) {
  const categoryName = req.body.name;
  const category = await service.addCategory(categoryName);
  console.log(category);
  return res.status(201).json(category);
}

export async function getCategories(req, res) {
  const categories = await service.getCategories();
  return res.status(200).json(categories);
}

export async function addPost(req, res) {
  const { title, content, category, author } = req.body;
  const post = await service.addPost(title, content, category, author);
  return res.status(201).json(post);
}

export async function getPosts(req,res){
  console.log("controller");
  const posts = await service.getPosts();
  return res.status(200).json(posts);
}