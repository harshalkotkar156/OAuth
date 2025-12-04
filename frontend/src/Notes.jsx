import React, { useState, useEffect } from 'react';
import { getNotes, createNote, updateNote, deleteNote } from './api';

const Notes = () => {
    const [notes, setNotes] = useState([]);
    const [currentNote, setCurrentNote] = useState({ title: '', content: '' });
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await getNotes();
            setNotes(response.data.notes);
        } catch (err) {
            setError('Failed to load notes');
            console.error(err);
        }
    };

    const handleSave = async () => {
        if (!currentNote.title.trim() || !currentNote.content.trim()) {
            setError('Title and content are required');
            return;
        }

        setLoading(true);
        setError('');

        try {
            if (editingId) {
                await updateNote(editingId, currentNote);
            } else {
                await createNote(currentNote);
            }
            await fetchNotes();
            setCurrentNote({ title: '', content: '' });
            setEditingId(null);
        } catch (err) {
            setError('Failed to save note');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (note) => {
        setCurrentNote({ title: note.title, content: note.content });
        setEditingId(note._id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this note?')) return;

        try {
            await deleteNote(id);
            await fetchNotes();
            if (editingId === id) {
                setCurrentNote({ title: '', content: '' });
                setEditingId(null);
            }
        } catch (err) {
            setError('Failed to delete note');
            console.error(err);
        }
    };

    const handleCancel = () => {
        setCurrentNote({ title: '', content: '' });
        setEditingId(null);
        setError('');
    };

    return (
        <div className="w-full max-w-6xl mx-auto p-6 space-y-6">
            {/* Notepad Editor */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    {editingId ? 'Edit Note' : 'Create New Note'}
                </h2>
                
                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <input
                        type="text"
                        placeholder="Note Title"
                        value={currentNote.title}
                        onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    
                    <textarea
                        placeholder="Write your note here..."
                        value={currentNote.content}
                        onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                        rows="10"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono"
                    />

                    <div className="flex gap-3">
                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-400"
                        >
                            {loading ? 'Saving...' : editingId ? 'Update Note' : 'Save Note'}
                        </button>
                        
                        {editingId && (
                            <button
                                onClick={handleCancel}
                                className="px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400"
                            >
                                Cancel
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Notes List */}
            <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">
                    My Notes ({notes.length})
                </h2>

                {notes.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No notes yet. Create your first note above!</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {notes.map((note) => (
                            <div
                                key={note._id}
                                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                            >
                                <h3 className="font-semibold text-gray-800 mb-2 truncate">
                                    {note.title}
                                </h3>
                                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                                    {note.content}
                                </p>
                                <div className="text-xs text-gray-400 mb-3">
                                    {new Date(note.updatedAt).toLocaleDateString()} {new Date(note.updatedAt).toLocaleTimeString()}
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(note)}
                                        className="px-3 py-1 text-sm bg-green-600 text-white rounded hover:bg-green-700 focus:outline-none"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(note._id)}
                                        className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700 focus:outline-none"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;
