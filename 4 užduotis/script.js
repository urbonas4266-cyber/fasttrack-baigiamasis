const STORAGE_KEY = "notes";

const noteForm = document.getElementById("note-form");
const titleInput = document.getElementById("note-title");
const textInput = document.getElementById("note-text");
const cancelBtn = document.getElementById("cancel-btn");
const notesContainer = document.getElementById("notes-container");

let notes = [];

document.addEventListener("DOMContentLoaded", () => {
  loadNotes();
  renderNotes();
});

function loadNotes() {
  const stored = localStorage.getItem(STORAGE_KEY);
  notes = stored ? JSON.parse(stored) : [];
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

textInput.addEventListener("focus", () => {
  noteForm.classList.remove("collapsed");
});

cancelBtn.addEventListener("click", () => {
  resetForm();
});

noteForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const text = textInput.value.trim();

  if (!text) return;

  const newNote = {
    id: Date.now().toString(),
    title,
    text,
    done: false,
    createdAt: Date.now(),
  };

  notes.unshift(newNote);
  saveNotes();
  renderNotes();
  resetForm();
});

function resetForm() {
  titleInput.value = "";
  textInput.value = "";
  noteForm.classList.add("collapsed");
}

function renderNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note";
    card.dataset.id = note.id;

    if (note.title) {
      const h3 = document.createElement("h3");
      h3.className = "note-title";
      h3.textContent = note.title;
      card.appendChild(h3);
    }

    const p = document.createElement("p");
    p.className = "note-body";
    if (note.done) p.classList.add("done");
    p.textContent = note.text;
    card.appendChild(p);

    const delBtn = document.createElement("button");
    delBtn.className = "note-delete";
    delBtn.setAttribute("aria-label", "Delete note");
    delBtn.textContent = "🗑";
    card.appendChild(delBtn);

    notesContainer.appendChild(card);
  });
}

notesContainer.addEventListener("click", (e) => {
  const noteEl = e.target.closest(".note");
  if (!noteEl) return;

  const id = noteEl.dataset.id;
  const note = notes.find((n) => n.id === id);
  if (!note) return;

  if (e.target.classList.contains("note-delete")) {
    notes = notes.filter((n) => n.id !== id);
    saveNotes();
    renderNotes();
    return;
  }

  if (e.target.classList.contains("note-body")) {
    note.done = !note.done;
    saveNotes();

    renderNotes();
  }
});
