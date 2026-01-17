import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const API = "http://localhost:8000/notes";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editTags, setEditTags] = useState("");

  const fetchNotes = () => {
    fetch(API).then(r => r.json()).then(setNotes);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async (e) => {
    e.preventDefault();
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title,
        content,
        tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      }),
    });
    setTitle("");
    setContent("");
    setTags("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    fetchNotes();
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditTags(note.tags.join(", "));
  };

  const saveEdit = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: editTitle,
        content: editContent,
        tags: editTags.split(",").map(t => t.trim()).filter(Boolean),
      }),
    });
    setEditingId(null);
    fetchNotes();
  };

  return (
    <div className="min-h-screen text-white px-6 py-10 relative overflow-hidden">

      
      {/* Ambient animated background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/10 blur-[140px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 blur-[140px] rounded-full animate-pulse" />
      </div>

      <main className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-wide mb-8"
        >
          Notes<span className="text-cyan-400">_</span>
        </motion.h1>

        {/* Create Form */}
        <form
          onSubmit={addNote}
          className="bg-black/60 backdrop-blur border border-cyan-500/20 rounded-xl p-6 mb-10 space-y-4 shadow-[0_0_40px_rgba(0,255,255,0.03)]"
        >
          <input
            className="w-full bg-black/40 border border-cyan-500/10 rounded px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="> title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            className="w-full bg-black/40 border border-cyan-500/10 rounded px-3 py-2 text-sm min-h-[100px] outline-none focus:border-cyan-400"
            placeholder="> write your note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          <input
            className="w-full bg-black/40 border border-cyan-500/10 rounded px-3 py-2 text-sm outline-none focus:border-cyan-400"
            placeholder="> tags: cyber, ideas, logs"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />

          <button className="text-cyan-400 border border-cyan-400/40 px-4 py-2 rounded text-sm hover:bg-cyan-400/10 transition">
            + Create Note
          </button>
        </form>

        {/* Notes Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {notes.map((note) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="bg-black/60 backdrop-blur border border-cyan-500/20 rounded-xl p-5 shadow-[0_0_40px_rgba(0,255,255,0.03)]"
              >
                {editingId === note.id ? (
                  <>
                    <input
                      className="w-full bg-black/40 border border-cyan-500/10 rounded px-2 py-1 mb-2 text-sm"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <textarea
                      className="w-full bg-black/40 border border-cyan-500/10 rounded px-2 py-1 mb-2 text-sm"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                    />
                    <input
                      className="w-full bg-black/40 border border-cyan-500/10 rounded px-2 py-1 mb-3 text-sm"
                      value={editTags}
                      onChange={(e) => setEditTags(e.target.value)}
                    />

                    <div className="flex gap-3 text-sm">
                      <button onClick={() => saveEdit(note.id)} className="text-green-400">
                        Save
                      </button>
                      <button onClick={() => setEditingId(null)} className="text-gray-500">
                        Cancel
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="text-base font-semibold mb-1 text-cyan-300">
                      {note.title}
                    </h2>

                    <p className="text-sm text-gray-400 mb-3">{note.content}</p>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {note.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs text-cyan-400 border border-cyan-400/20 px-2 py-0.5 rounded"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 text-xs">
                      <button onClick={() => startEdit(note)} className="text-yellow-400">
                        Edit
                      </button>
                      <button onClick={() => deleteNote(note.id)} className="text-red-400">
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
