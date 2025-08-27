import { useEffect, useState } from "react";
import axios from "axios";
import { CreateNote } from "../components/CreateNote";
import { ViewNotes } from "../components/ViewNotes";

const API = "http://localhost:3001/notes";

export default function Home() {
  const [view, setView] = useState(null);
  const [notes, setNotes] = useState([]);

  const fetchNotes = async () => {
    try {
      const res = await axios.get(API);
      setNotes(res.data.notes);
    } catch {
      alert("Failed to fetch notes");
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen p-6 gap-y-6 flex flex-col justify-start w-full">
      <section className="mt-20 text-5xl font-extrabold text-center">
        <h1>Note app</h1>
      </section>
      <section className="flex justify-center gap-x-3 font-bold">
        <button
          onClick={() => setView("notes")}
          className=" p-5 bg-sky-200 flex rounded-2xl cursor-pointer border hover:bg-sky-300"
        >
          My note
        </button>
        <button
          onClick={() => setView("note")}
          className=" p-5 bg-rose-100 flex rounded-2xl cursor-pointer border hover:bg-rose-200"
        >
          Create New Note
        </button>
      </section>
      <section className="w-full flex justify-center gap-x-3">
        {view === "notes" ? (
          <section className=" p-5  flex">
            <ViewNotes
              notes={notes}
              setNotes={setNotes}
              fetchNotes={fetchNotes}
              API={API}
            />
          </section>
        ) : view === "note" ? (
          <section className=" p-5  flex">
            {" "}
            <CreateNote notes={notes} fetchNotes={fetchNotes} API={API} />
          </section>
        ) : null}
      </section>
    </div>
  );
}
