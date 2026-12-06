import { AppError } from "../utils/AppError.js";

export function checkId(req, res, next) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    AppError("you have to enter the id ", 400);
  }
  req.params.id = id;
  next();
}

export function checkName(req, res, next) {
  const name = req.body.name ?? "";
  console.log(name);

  if (!name || typeof name !== "string" || !name.trim()) {
    return next(new AppError("Name can not be empty", 400));
  }
  next();
}
export function checkEmial(req, res, next) {
  const email = req.body.email ?? "";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) throw new AppError("Please Enter a valid Email");
  next();
}
