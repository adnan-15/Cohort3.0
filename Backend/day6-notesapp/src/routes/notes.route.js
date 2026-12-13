const express = require("express");
const {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updateNotesController,
  deleteNotesController,
} = require("../controllers/notes.controller");

const router = express.Router();

// CREATE
router.post("/create", createNotesController);

// READ ALL
router.get("/allNotes", getAllNotesController);

// READ ONE
router.get("/:id", getSingleNoteController);

// UPDATE VIA PUT
router.put("/:id", updateNotesController);

// UPDATE VIA PATCH

// DELETE
router.delete("/:id", deleteNotesController);

module.exports = router;
