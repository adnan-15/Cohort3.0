const express = require("express");
const connectDB = require("./config/db");
const NotesModel = require("./models/note.model");

const app = express();
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("done");
});

app.post("/create", async (req, res) => {
  let { title, description } = req.body;
  const newNote = await NotesModel.create({
    title,
    description,
  });
  res.send({
    success: true,
    message: "note created successfully",
    data: newNote,
  });
});

module.exports = app;
