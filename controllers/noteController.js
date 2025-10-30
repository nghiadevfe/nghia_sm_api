import Note from '../models/Note.js';

// get all notes
export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find();
        res.json(notes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// create new note
export const createNote = async (req, res) => {
    const { title, content } = req.body;

    try {
        const note = await Note.create({ title, content });
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// update note
export const updateNote = async (req, res) => {
    const { id } = req.params;
    try {
        const note = await Note.findByIdAndUpdate(id, req.body, { new: true });
        res.json(note);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};

// delete note
export const deleteNote = async (req, res) => {
    const { id } = req.params;
    try {
        await Note.findByIdAndDelete(id);
        res.json({ message: 'Note deleted' });
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
};