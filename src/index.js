import express from "express";
import router from "./routes/blog.routes.js";

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

app.use("/blog", router);

app.use((req, res) => {
  res.status(404).json({ error: "Route Not Found" });
});

app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "invalid Json Bodya" });
  }
  if (err.code === "23503")
    return res
      .status(404)
      .json({ error: "referenced author, category or post does not exist" });

  if (err.code === "23502")
    return res.status(400).json({ error: "a required feild is missing" });

  if (err.code === "22P02")
    return res.status(400).json({ error: "Invalid input" });
  
  if (err.statusCode)
    return res.status(err.statusCode).json({ error: err.message });

  console.log(err);
  res.status(500).json({ error: "Server Error" });
});

app.listen(PORT, console.log(`Running on http://localhost:${PORT}`));
