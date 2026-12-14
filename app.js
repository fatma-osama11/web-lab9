const dotenv = require("dotenv");
dotenv.config({
  path: "./atlas-credentials.env",
});
const mongoose = require("mongoose");
const express = require("express");
const app = express();

const booksRouter = require("./routers/Books");

app.use(express.json());

app.use("/books", booksRouter);

async function dbConnect() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Database connected");

    app.listen(5000, () => {
      console.log("Server is running on port 5000");
    });
  } catch (error) {
    console.error("Error connecting to database:", error);
  }
}

dbConnect();