Blog API

A REST API I built with Node.js, Express and PostgreSQL. You can add, get, edit and delete authors, categories, posts and comments. The goal of the project is working with relationships between tables (data modeling, foreign keys and JOIN queries). The data is stored in a PostgreSQL database, so it stays after the server restarts.

Endpoints

All routes start with /blog

* Authors: POST /author, GET /author/:id, DELETE /author/:id
* Categories: POST /category, GET /category
* Posts: POST /post, GET /post/getall, GET /post, GET /post/category, GET /post/author/:id, GET /getposts?limit=10&offset=0, PATCH /post/:id, DELETE /post/:id
* Comments: POST /comment, GET /comments, GET /comment/getpost, DELETE /comment/:id

Features

An author has many posts, a category has many posts and a post has many comments, connected with foreign keys. Deleting a post deletes its comments, and an author who still has posts cannot be deleted. Posts are returned with the author name and the category name using JOIN queries, and the posts can be paginated with limit and offset. Validate the ids and the request body. Returns a message with the right status code if the input is invalid (400), the author, post or category is not found (404), or the email already exists or the author still has posts (409). All errors are handled in one place. The code is split into routes, middleware, controllers, services, utils and a repo folder for the SQL.

Built with

Node.js, Express and PostgreSQL (using the pg library).

Installation

You need Node.js, npm and PostgreSQL installed. Clone the repo, run npm install, create a database called blogdb and run the schema.sql file inside it to create the tables. Create a file called .env in the root of the project and put PORT=4000 and DATABASE_URL. Start the server by running npm run dev. Open http://localhost:4000/blog/ to see the posts. Use Postman to try POST, PATCH and DELETE.
