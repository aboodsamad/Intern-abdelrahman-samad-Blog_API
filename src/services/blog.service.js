import { AppError } from "../utils/AppError.js";
import * as repo from "../repo/blog.repo.js";

export async function addAuthor(name, email) {
  try {
    const author = await repo.addAuthor(name, email);
    return author;
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("Email already exists", 409);
    }
    throw err;
  }
}

export function getAuthor(id) {
  const author = repo.getAuthor(id);
  if (!author) throw new AppError("Author has not been found", 404);
  return author;
}

export async function addCategory(name) {
  try {
    const category = await repo.addCategory(name);
    return category;
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("name already exist", 400);
    }
    if (err.code === "23502") {
      throw new AppError("name can not be null", 400);
    }
    throw err;
  }
}

export async function getCategories() {
  const categories = await repo.getCategories();
  return categories;
}

export async function addPost(title, content, category, author) {
  const [author_id, category_id] = await Promise.all([
    getCategoryId(category),
    getAuthorId(author),
  ]);

  const post = await repo.addPost(title, content, category_id.id, author_id.id);
  return post;
}

export async function getPosts() {
  const posts = await repo.getPosts();
  if (!posts) return "there is no posts yet";
  return posts;
}

async function getCategoryId(category_name) {
  const category = await repo.getCategoryId(category_name);
  if (!category) {
    throw new AppError("category does not exist", 404);
  }
  return category;
}

async function getAuthorId(author_name) {
  const author = await repo.getAuthorId(author_name);
  if (!author) {
    throw new AppError("author does not exist", 404);
  }
  return author;
}

export async function addComment(title, author, post_id) {
  const author_id = await getAuthorId(author);
  const comment = await repo.addComments(title, author_id, post_id);
  return comment;
}

export async function getComments() {
  const commments = await repo.getComments();
  if (!commments) return "there is no comments";

  return commments;
}

export async function getPostCommnets(post_id) {
  const comments = repo.getPostComments(post_id);
  return comments;
}

export async function getFullPost(post_id) {
  const post = await repo.getFullPost(post_id);
  if (!post) throw new AppError("there is no posts with this id ", 400);
  return post;
}

export async function getPostsByCategory(category_id) {
  const posts = await repo.getPostsByCategory(category_id);
  if (!posts) throw new AppError("there is no posts in this category", 400);
  return posts;
}

export async function getAuthorPosts(author_name) {
  const posts = await repo.getAuthorPosts(author_name);
  if (!posts)
    throw new AppError("there is no posts writen by this author", 400);
  return posts;
}

export async function editPost(id, title, content, category_id, author_id) {
  const post = await repo.editPost(id, title, content, category_id, author_id);
  return post;
}

export async function deletePost(id){
  const post = await repo.deletePost(id);
  console.log(post);
  if(!post) throw new AppError("there is no post with this id ", 404);
  console.log("we are not here")
  return post;
}

export async function deleteComment(id){
  const comment = await repo.deleteComment(id);
  if(!comment) throw new AppError("there is no comment with this id ",404);
  return comment;
}

export async function deleteAuthor(id){
  const exist = await repo.getAuthor(id);
  if(!exist) throw new AppError("this author does not exist " , 404);
  const author = await repo.deleteAuthor(id);
  if(author.length === 0 ) throw new AppError("we can not delte this error since he/she has posts",400);
  return author;
}

export async function getPostsAsPunch(limit , offset){
  const posts = await repo.getPostsAsPunch(limit , offset);
  if(!posts.length) throw new AppError("there is no posts ", 400);
  return posts;
}