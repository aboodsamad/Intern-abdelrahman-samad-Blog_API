import pg from "pg";

export const pool = new pg.Pool({connectionString : process.env.DATABASE_URL}); 

export async function addAuthor(name,email){
    const author = await pool.query("INSERT INTO AUTHORS (name, email) values ($1,$2) RETURNING *", [name,email]);
    return author;
}

export async function getAuthor(name){
    console.log(`[${name}]`, typeof name);
    const {rows} = await pool.query("SELECT * FROM authors WHERE NAME = $1",[name]);
    return rows;
}