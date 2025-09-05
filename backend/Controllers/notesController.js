import Note from "../model/Notes.js"

export async function getAllNotes(req, res){
  try{
    const notes = await Note.find().sort({ createdAt: -1 });
    return res.status(200).json(notes);
  }catch(err){
    console.log(err);
    return res.status(500).json({ message: err });
  }
}

export async function getNoteById(req, res){
  try{
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    return res.status(200).json(note);
  }catch(err){
    console.log(err);
    return res.status(500).json({ message: err });
  }
}

export async function createNote(req, res){
  const { title, content } = req.body;
  try{
    const createNote = new Note({
      title,
      content
    });
    await createNote.save();
    return res.status(200).json(createNote);
  }catch(err){
    console.log(err);
    return res.status(500).json({ message: err });
  }
}

export async function updateNote(req, res){
  const { title, content } = req.body;
  try{
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content
      },
      {
        new: true
      }
    )
    if (!updatedNote) return res.status(404).json({ message: "Note not found" });
    return res.status(200).json(updatedNote);
  }catch(err){
    console.log(err);
    return res.status(500).json({ message: err })
  }
}


export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) return res.status(404).json({ message: "Note not found" });
    res.status(200).json({ message: "Note deleted successfully!" });
  } catch (error) {
    console.error("Error in deleteNote controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}