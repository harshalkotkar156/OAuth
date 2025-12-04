const Note = require('../models/noteModel');
const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded._id;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

// Get all notes for the logged-in user
exports.getNotes = [verifyToken, async (req, res) => {
    try {
        const notes = await Note.find({ userId: req.userId }).sort({ updatedAt: -1 });
        res.status(200).json({ notes });
    } catch (err) {
        res.status(500).json({ message: 'Error fetching notes' });
    }
}];

// Create a new note
exports.createNote = [verifyToken, async (req, res) => {
    try {
        const { title, content } = req.body;
        if (!title || !content) {
            return res.status(400).json({ message: 'Title and content are required' });
        }
        const note = await Note.create({
            title,
            content,
            userId: req.userId
        });
        res.status(201).json({ message: 'Note created successfully', note });
    } catch (err) {
        res.status(500).json({ message: 'Error creating note' });
    }
}];

// Update a note
exports.updateNote = [verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        
        const note = await Note.findOne({ _id: id, userId: req.userId });
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        
        note.title = title || note.title;
        note.content = content || note.content;
        await note.save();
        
        res.status(200).json({ message: 'Note updated successfully', note });
    } catch (err) {
        res.status(500).json({ message: 'Error updating note' });
    }
}];

// Delete a note
exports.deleteNote = [verifyToken, async (req, res) => {
    try {
        const { id } = req.params;
        const note = await Note.findOneAndDelete({ _id: id, userId: req.userId });
        
        if (!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting note' });
    }
}];
