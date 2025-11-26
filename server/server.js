const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/tutorial");

const noteSchema = new mongoose.Schema({
  todo: String,
  completed: { type: Boolean, default: false },
});

const Note = mongoose.model("Note", noteSchema);

app.get("/notes", async (req, res) => {
  const notes = await Note.find().sort({ _id: -1 });
  res.json(notes);
});

app.post("/create", async (req, res) => {
  const note = new Note({ todo: req.body.todo });
  await note.save();
  res.json({ success: true });
});

app.get("/delete/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.get("/toggle/:id", async (req, res) => {
  const note = await Note.findById(req.params.id);
  note.completed = !note.completed;
  await note.save();
  res.json({ success: true });
});

app.listen(8080, () => {
  console.log("server started at port 8080");
});
