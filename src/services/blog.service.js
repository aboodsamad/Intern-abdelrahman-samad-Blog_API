import { AppError } from "../utils/AppError.js";
import * as repo from "../repo/blog.repo.js";

export async function addAuthor(name, email) {
  try {
    const author =  await repo.addAuthor(name, email);
    return author;
  } catch (err) {
    if (err.code === "23505") {
      throw new AppError("Email already exists", 409);
    }
    throw err;
  }
}

export function getAuthor(name){
    const author = repo.getAuthor(name);
    if(!author) throw new AppError("Author has not been found", 404);
    return author;
}