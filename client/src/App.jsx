import React, { useState, useEffect } from "react";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  const fetchNotes = async () => {
    const res = await fetch("http://localhost:8080/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const createNote = async () => {
    if (!text.trim()) return;
    await fetch("http://localhost:8080/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ todo: text }),
    });
    setText("");
    fetchNotes();
  };

  const deleteNote = async (id) => {
    await fetch(`http://localhost:8080/delete/${id}`);
    fetchNotes();
  };

  const toggleNote = async (id) => {
    await fetch(`http://localhost:8080/toggle/${id}`);
    fetchNotes();
  };

  return (
    <div>
      <h1>Notes</h1>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={createNote}>Add</button>

      <ul>
        {notes.map((n) => (
          <li key={n._id}>
            <span>{n.todo}</span>
            <button onClick={() => toggleNote(n._id)}>
              {n.completed ? "❌" : "✅"}
            </button>
            <button onClick={() => deleteNote(n._id)}>🗑️</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
