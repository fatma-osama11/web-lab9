const express = require("express");
const router = express.Router();

const Book = require("../models/Books");

router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


router.get("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.json(book);
});


router.post("/", async (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).send("Missing required fields");
  }

  const newBook = await Book.create({
    title,
    author,
    year,
    available: true,
  });

  res.status(201).json(newBook);
});


router.delete("/:id", async (req, res) => {
  const book = await Book.findByIdAndDelete(req.params.id);

  if (!book) {
    return res.status(404).send("Book not found");
  }

  res.send("Book deleted successfully");
});

module.exports = router;