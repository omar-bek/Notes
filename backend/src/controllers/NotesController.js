import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find();
    res.send(notes);
  } catch (error) {
    res.send(500).json({ message: "interal server error" });
  }
}

export async function getOne(req, res) {
  try {
    const noteId = req.params.id;
    const oneNote = await Note.findById(noteId);
    if (!oneNote) {
      return res.status(404).json({ message: "note not found" });
    }
    res.status(200).json({ oneNote });
  } catch (error) {
    res.status(500).json({ message: "interal server error" });
  }
}
export async function createNote(req, res) {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const newNote = new Note({ title, content });
    const note = await newNote.save();

    res.status(201).json(note);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const noteId = req.params.id;
    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { title, content },
      { new: true }
    );
    if (!updatedNote) {
      return res.status(404).json({ message: "note not found" });
    }

    res.status(200).json({ updatedNote });
  } catch (error) {
    res.status(500).json({ message: "interal server error" });
  }
}
export async function deleteNote(req, res) {
  try {
    const updatedNote = await Note.findByIdAndDelete(req.params.id);
    if (!updatedNote)
      return res.status(404).json({ message: "note not found" });

    res.status(200).json({ message: "note has been successfully deleted" });
  } catch (error) {
    res.status(500).json({ message: "interal server error" });
  }
}
