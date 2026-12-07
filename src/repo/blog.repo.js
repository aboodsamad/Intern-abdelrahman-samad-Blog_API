import pg from "pg";

export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

export async function addAuthor(name, email) {
  const author = await pool.query(
    "INSERT INTO AUTHORS (name, email) values ($1,$2) RETURNING *",
    [name, email],
  );
  return author;
}

export async function getAuthor(name) {
  console.log(`[${name}]`, typeof name);
  const { rows } = await pool.query("SELECT * FROM authors WHERE NAME = $1", [
    name,
  ]);
  return rows;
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

export async function getAuthorId(author) {
  const { rows } = await pool.query("SELECT id FROM authors WHERE name = $1", [
    author,
  ]);
  return rows[0];
}
export async function getCategoryId(category) {
  const { rows } = await pool.query("SELECT id FROM category WHERE name = $1", [
    category,
  ]);
  return rows[0];
}

export async function addPost(title, content, category, author) {
  const { rows } = await pool.query(
    "INSERT INTO posts (title, content, category_id,author_id) VALUES ($1,$2,$3,$4) RETURNING * ",
    [title, content, category, author],
  );
  return rows;
}
