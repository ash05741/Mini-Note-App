"use client";
import { useState, useEffect } from "react";

export default function Home() {
  // ... [All state variables remain exactly the same]
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(null);

  const fetchNotes = async (searchQuery = "") => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/notes?query=${searchQuery}`);
      const data = await res.json();
      setNotes(data.notes);
    } catch (error) {
      console.error("Failed to fetch", error);
    }
    setIsLoading(false);
  };

  useEffect(() => { fetchNotes(search); }, [search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/notes/${editingId}` : "/api/notes";

    await fetch(url, {
      method,
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ title, description }),
    });

    setEditingId(null); setTitle(""); setDescription("");
    fetchNotes(search); setIsSubmitting(false);
  };

  const handleDelete = async (id) => {
    setIsDeleting(id);
    await fetch(`/api/notes/${id}`, { method: "DELETE" });
    fetchNotes(search); setIsDeleting(null);
  };

  const handleEdit = (note) => {
    setEditingId(note._id); setTitle(note.title); setDescription(note.description);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-6 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">Mini Notes</h1>
            <p className="text-foreground/60 mt-1">Organize your thoughts.</p>
          </div>
          <input
            type="text" placeholder="Search notes..." value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-96 p-3 rounded-2xl bg-foreground/5 border border-transparent focus:border-foreground/20 focus:bg-background outline-none transition-all"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section (Sidebar on Desktop) */}
          <div className="lg:col-span-1 h-fit sticky top-10">
            <form onSubmit={handleSubmit} className="p-6 rounded-3xl bg-foreground/[0.03] border border-foreground/10 flex flex-col gap-4 shadow-sm">
              <h2 className="text-lg font-bold">{editingId ? "Editing Note" : "New Note"}</h2>
              <input
                type="text" placeholder="Title" value={title} required
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-xl bg-background border border-foreground/10 focus:ring-2 focus:ring-foreground/20 outline-none"
              />
              <textarea
                placeholder="Description" value={description} required
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-xl bg-background border border-foreground/10 min-h-[150px] resize-y focus:ring-2 focus:ring-foreground/20 outline-none"
              />
              <button disabled={isSubmitting} type="submit" className="w-full bg-foreground text-background font-bold py-3 rounded-xl hover:opacity-90 disabled:opacity-50 transition-opacity">
                {isSubmitting ? "Saving..." : editingId ? "Update Note" : "Save Note"}
              </button>
              {editingId && (
                <button type="button" onClick={() => { setEditingId(null); setTitle(""); setDescription(""); }} className="text-sm text-foreground/50 hover:text-foreground">
                  Cancel Edit
                </button>
              )}
            </form>
          </div>

          {/* Notes Grid Section */}
          <div className="lg:col-span-2">
            {isLoading ? (
              <p className="animate-pulse text-foreground/50">Loading notes...</p>
            ) : notes.length === 0 ? (
              <div className="h-40 flex items-center justify-center rounded-3xl border border-dashed border-foreground/20 text-foreground/50">
                No notes found.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {notes.map((note) => (
                  <div key={note._id} className="p-6 rounded-3xl border border-foreground/10 bg-background hover:shadow-md transition-shadow flex flex-col justify-between group">
                    <div className="min-w-0">
                      <h3 className="font-bold text-xl mb-2 truncate">{note.title}</h3>
                      <p className="text-foreground/70 text-sm line-clamp-4 mb-4 break-words">{note.description}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-foreground/10 pt-4 mt-auto">
                      <span className="text-xs text-foreground/40 font-medium">
                        {new Date(note.createdAt).toLocaleDateString()}
                      </span>
                      <div className="flex gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleEdit(note)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-foreground/5 hover:bg-foreground/10">Edit</button>
                        <button onClick={() => handleDelete(note._id)} disabled={isDeleting === note._id} className="text-xs font-semibold px-3 py-1.5 rounded-lg text-red-500 bg-red-500/10 hover:bg-red-500/20 disabled:opacity-50">
                          {isDeleting === note._id ? "..." : "Del"}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}