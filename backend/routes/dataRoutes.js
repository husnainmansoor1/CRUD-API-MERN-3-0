const express = require("express");
const router = express.Router();
const {
  createData,
  updateData,
  deleteData,
} = require("../controllers/dataControl");
const DataModel = require("../models/dataProfile");
const asyncHandler = require("../middleware/asyncHandler");
const verifyToken = require("../middleware/auth");
require("dotenv").config();

// GET All Data
router.get("/", verifyToken, asyncHandler(async (req, res) => {
  const allData = await DataModel.find();
  res.json(allData);
}));

// POST - Create Data
router.post("/", asyncHandler(async (req, res) => {
  const { author, title, description } = req.body;
  const newData = await createData({ author, title, description });
  res.status(201).json(newData);
}));

// GET Single Data by ID
router.get("/:id", verifyToken, asyncHandler(async (req, res) => {
  const singleData = await DataModel.findById(req.params.id);
  if (!singleData) {
    res.status(404);
    throw new Error("Data not found");
  }
  res.json(singleData);
}));

// PUT - Update by ID
router.put("/:id", asyncHandler(async (req, res) => {
  const updated = await updateData(req.params.id, req.body);
  res.json(updated);
}));

// DELETE - Delete by ID
router.delete("/:id", asyncHandler(async (req, res) => {
  const deleted = await deleteData(req.params.id);
  res.json(deleted);
}));

module.exports = router;
