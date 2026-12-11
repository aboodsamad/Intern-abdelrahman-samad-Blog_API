import * as service from "../services/blog.service.js";

export async function addAuthor(req, res) {
  const name = req.body.name;
  const email = req.body.email;
  const author = await service.addAuthor(name, email);
  return res.status(201).json(author);
}

export async function getAuthor(req, res) {
  const id = Number(req.params.id);
  const author = await service.getAuthor(id);
  return res.status(200).json(author);
}

export async function addCategory(req, res) {
  const categoryName = req.body.name;
  const category = await service.addCategory(categoryName);
  return res.status(201).json(category);
}

export async function getCategories(req, res) {
  const categories = await service.getCategories();
  return res.status(200).json(categories);
}

export async function addPost(req, res) {
  const { title, content, category, author_id } = req.body ?? {};
  const post = await service.addPost(title, content, category, author_id);
  return res.status(201).json(post);
}

export async function getPosts(req, res) {
  const posts = await service.getPosts();
  return res.status(200).json(posts);
}

export async function addComment(req, res) {
  const { content, author_id, post_id } = req.body ?? {};
  const comment = await service.addComment(content, author_id, post_id);
  return res.status(201).json(comment);
}

export async function getComments(req, res) {
  const commments = await service.getComments();
  return res.status(200).json(commments);
}

export async function getPostCommnets(req, res) {
  const post_id = req.body.post_id;
  const comments = await service.getPostCommnets(post_id);
  return res.status(200).json(comments);
}

export async function getFullPost(req, res) {
  const post_id = req.body.post_id;
  const post = await service.getFullPost(post_id);
  return res.status(200).json(post);
}

export async function getPostsByCategory(req, res) {
  const category_id = req.body.category_id;
  const posts = await service.getPostsByCategory(category_id);
  return res.status(200).json(posts);
}

export async function getAuthorPosts(req, res) {
  const author_id = req.body.author_id;
  const posts = await service.getAuthorPosts(author_id);
  return res.status(200).json(posts);
}

export async function editPost(req, res) {
  const id = Number(req.params.id);
  const { title, content, category_id, author_id } = req.body ?? {};
  const post = await service.editPost(
    id,
    title,
    content,
    category_id,
    author_id,
  );
  return res.status(200).json(post);
}

export async function deletePost(req, res) {
  const id = Number(req.params.id);
  const post = await service.deletePost(id);
  return res.status(200).json(post);
}

export async function deleteComment(req, res) {
  const id = Number(req.params.id);
  const comment = await service.deleteComment(id);
  return res.status(200).json(comment);
}

export async function deleteAuthor(req, res) {
  const id = Number(req.params.id);
  const author = await service.deleteAuthor(id);
  return res.status(200).json(author);
}

export async function getPostsAsPunch(req, res) {
  const limit = Number(req.query.limit) || 10;
  const offset = Number(req.query.offset) || 0;
  const posts = await service.getPostsAsPunch(limit, offset);
  return res.status(200).json(posts);
}
