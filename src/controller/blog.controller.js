import {
  checkEmial,
  checkId,
  checkName,
} from "../middleware/blog.middleware.js";
import * as service from "../services/blog.service.js";

export async function addAuthor(req, res) {
  const {name,  email} = req.body;
  const author = await service.addAuthor(name, email);
  console.log(author);
  return res
    .status(201)
    .json({ message: ` author has been addded secessfully` });
}

export async function getAuthor(req, res){
    const name = req.body.name;
    const author = await service.getAuthor(name);
    return res.status(200).json(author);
}