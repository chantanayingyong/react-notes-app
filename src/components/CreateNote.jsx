import axios from "axios";
import { useState } from "react";

export function CreateNote({ fetchNotes, API }) {
  const [form, setForm] = useState({
    title: "",
    content: "",
    tags: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("UserTable - Form data:", form);
    console.log("UserTable - API:", API);
    console.log("UserTable - fetchNotes:", fetchNotes);
    try {
      await axios.post(API, form);
      await fetchNotes();

      setForm({
        title: "",
        content: "",
        tags: "",
      });
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <form onSubmit={handleSubmit} className="pb-3">
        <input
          onChange={handleChange}
          value={form.title}
          name="title"
          className="bg-white mx-1 w-32 px-2 rounded border"
          placeholder="Title"
        />
        <input
          onChange={handleChange}
          value={form.content}
          name="content"
          className="bg-white mx-1 w-32 px-2 rounded border"
          placeholder="Content"
        />
        <input
          onChange={handleChange}
          value={form.tags}
          name="tags"
          className="bg-white mx-1 w-32 px-2 rounded border"
          placeholder="Tags"
        />
        <button
          type="submit"
          className="cursor-pointer bg-sky-500 hover:bg-sky-600 text-white px-3 py-2 mx-1 rounded-4xl"
        >
          Create new note
        </button>
      </form>
    </div>
  );
}
