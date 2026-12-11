import { pool } from "./db.repo.js";

export async function addAuthor(name, email) {
  const { rows } = await pool.query(
    "INSERT INTO AUTHORS (name, email) values ($1,$2) RETURNING *",
    [name, email],
  );
  return rows[0];
}

export async function getAuthor(id) {
  const { rows } = await pool.query("SELECT * FROM authors WHERE id = $1", [
    id,
  ]);
  return rows[0];
}

export async function addCategory(name) {
  const { rows } = await pool.query(
    "INSERT INTO category (name) VALUES ($1) RETURNING *",
    [name],
  );
  return rows;
}

export async function getCategories() {
  const { rows } = await pool.query("SELECT * FROM category");
  return rows;
}
export async function addPost(title, content, category, author) {
  const { rows } = await pool.query(
    "INSERT INTO posts (title, content, category_id,author_id) VALUES ($1,$2,$3,$4) RETURNING * ",
    [title, content, category, author],
  );
  return rows;
}

export async function getPosts() {
  const { rows } = await pool.query("SELECT * FROM posts");
  return rows;
}

export async function getFullPost(id) {
  const { rows } = await pool.query(
    `SELECT p.id, p.title, p.content, p.created_at,
            a.name AS author_name,
            c.name AS category_name 
     FROM posts P 
     JOIN authors a ON a.id = p.author_id
     JOIN category c ON c.id = p.category_id
     WHERE p.id = $1`,
    [id],
  );
  return rows[0];
}

export async function addComment(content,authro_id, post_id) {
  const { rows } = await pool.query(
    "INSERT INTO comments (content, post_id,author_id) VALUES ($1,$2,$3) RETURNING * ",
    [content, post_id, authro_id],
  );
  return rows[0];
}

export async function checkPostExist(post_id){
  const {rows} = await pool.query(`
      SELECT * FROM posts WHERE id = $1
    `,[post_id]);
    return rows[0];
}

export async function getComments() {
  const { rows } = await pool.query("SELECT * FROM comments");
  return rows;
}

export async function getPostComments(post_id) {
  const { rows } = await pool.query(
    "SELECT * FROM comments WHERE post_id = $1",
    [post_id],
  );
  return rows;
}

export async function getPostsByCategory(category_id) {
  const { rows } = await pool.query(
    `
      SELECT p.id, p.title, p.content, p.created_at,
             a.name AS author_name          
      FROM posts p
      JOIN authors a ON a.id = p.author_id
      WHERE p.category_id = $1
      ORDER BY p.created_at DESC
    `,
    [category_id],
  );
  return rows;
}

export async function getAuthorPosts(author_id) {
  const { rows } = await pool.query(
    `
    SELECT p.id, p.title, p.content,p.created_at,
           c.name AS category
    FROM posts p
    JOIN category c ON c.id = p.category_id
    JOIN authors a ON a.name = p.author_id WHERE a.id = $1
    `,
    [author_id],
  );
  return rows;
}

export async function editPost(id, title, content, category_id, author_id) {
  const { rows } = await pool.query(
    `
        UPDATE posts 
        SET title =$2, content = $3, category_id = $4, author_id = $5 
        WHERE id = $1 RETURNING *
    `,
    [id, title, content, category_id, author_id],
  );
  return rows[0];
}

export async function deletePost(id) {
  const { rows } = await pool.query(
    `DELETE FROM posts WHERE id = $1 RETURNING *`,
    [id],
  );
  return rows[0];
}

export async function deleteComment(id) {
  const { rows } = await pool.query(
    `DELETE FROM comments WHERE id = $1 RETURNING *`,
    [id],
  );
  return rows[0];
}

export async function deleteAuthor(id) {
  const { rows } = await pool.query(
    `DELETE FROM authors WHERE id = $1 AND NOT EXISTS
    (
      SELECT * FROM posts WHERE author_id = $1
    ) RETURNING *`,
    [id],
  );
  return rows;
}

export async function getPostsAsPunch(limit, offset){
  const {rows} = await pool.query(`
      SELECT * FROM posts ORDER BY created_at DESC LIMIT $1 OFFSET $2;
    `,[limit, offset]);
    return rows;

}

// export async function getPostCategory(cate_id){
//   const {rows} = await pool.query("SELECT name FROM category WHERE id = $1",[cate_id]);
//   return rows;
// }

// export async function getPostAuthor(auth_id){
//   const {rows} = await pool.query("SELECT name FROM authors WHERE id = $1",[auth_id]);
//   return rows;
// }


export async function getCategoryId(category) {
  const { rows } = await pool.query("SELECT id FROM category WHERE name = $1", [
    category,
  ]);
  return rows[0]?.id;
}
