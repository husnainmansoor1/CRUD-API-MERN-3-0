const express = require("express");
const router = express.Router();
const RegisterModel = require("../models/registerModel");
const { createRegister } = require("../controllers/registerControl");
const asyncHandler = require("../middleware/asyncHandler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();


const SECRET_KEY = process.env.SECRET_KEY;

router.post("/register", asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  await createRegister({ name, email, password });
  res.status(201).json();
}));

// Login + JWT
router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await RegisterModel.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid password");
  }

  const token = jwt.sign(
    { userId: user._id, email: user.email },
    SECRET_KEY,
    { expiresIn: "1h" }
  );

  res.status(200).json({ token, user });
}));


module.exports=router;