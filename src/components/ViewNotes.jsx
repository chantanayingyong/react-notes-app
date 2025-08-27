import axios from "axios";
import { TrashIcon } from "lucide-react";
import { useState } from "react";

export function ViewNotes({ notes, setNotes, fetchNotes, API }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    tags: "",
  });

  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({
    title: "",
    content: "",
    tags: "",
  });

  //edit note
  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this note?")) return;
    await axios.delete(`${API}/${id}`);
    setNotes(notes.filter((note) => note._id !== id));
  };

  const handleEdit = (note) => {
    setEditId(note._id);
    setEditForm({
      title: note.title,
      content: note.content,
      tags: note.tags,
    });
  };

  const handleEditSave = async (id) => {
    try {
      await axios.put(`${API}/${id}`, editForm);
      await fetchNotes();
      setEditId(null);
    } catch (error) {
      console.error("Error updating note"), error;
    }
  };

  const handleEditCancel = () => {
    setEditId(null);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {notes.map((note) => (
          <div
            key={note._id}
            className="border rounded-lg p-4 shadow bg-white hover:shadow-lg transition-shadow min-h-[200px] flex flex-col"
          >
            {editId === note._id ? (
              <div className="flex flex-col gap-2">
                <input
                  value={editForm.title}
                  onChange={handleEditChange}
                  name="title"
                  className="bg-white px-2 py-1 rounded border"
                  placeholder="Title"
                />
                <input
                  value={editForm.content}
                  onChange={handleEditChange}
                  name="content"
                  className="bg-white px-2 py-1 rounded border"
                  placeholder="Content"
                />
                <input
                  value={editForm.tags}
                  onChange={handleEditChange}
                  name="tags"
                  className="bg-white px-2 py-1 rounded border"
                  placeholder="Tags"
                />
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEditSave(note._id)}
                    className="bg-teal-500 hover:bg-teal-600 text-white px-3 py-1 rounded-xl"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleEditCancel}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-3 py-1 rounded-xl"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-lg">{note.title}</h3>
                <p className="text-gray-700">{note.content}</p>
                <div className="text-sm text-gray-500">{note.tags}</div>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(note)}
                    className="bg-violet-300 hover:bg-violet-400 text-white px-3 py-1 rounded-xl"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-rose-400 hover:bg-rose-500 text-white px-3 py-1 rounded-xl"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
