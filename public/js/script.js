let notes = [];
let editId = null;

loadNotes();

async function loadNotes() {
  const response = await fetch("/api/notes");
  notes = await response.json();
  renderNotes();
}

async function addNote() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const category = document.getElementById("category").value;

  if (!title || !content) {
    alert("Minden mezőt tölts ki!");
    return;
  }

  if (editId) {
    await fetch(`/api/notes/${editId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, category, content })
    });

    editId = null;
  } else {
    await fetch("/api/notes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, category, content })
    });
  }

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
  document.getElementById("category").value = "Személyes";

  loadNotes();
}

async function deleteNote(id) {
  await fetch(`/api/notes/${id}`, {
    method: "DELETE"
  });

  loadNotes();
}

function editNote(id) {
  const note = notes.find(note => note.id === id);

  document.getElementById("title").value = note.title;
  document.getElementById("content").value = note.content;
  document.getElementById("category").value = note.category;

  editId = id;
}

function renderNotes() {
  const notesDiv = document.getElementById("notes");

  notesDiv.innerHTML = "";

  notes.forEach((note) => {
    notesDiv.innerHTML += `
      <div class="note">
        <h3>${note.title}</h3>

        <p><strong>Kategória:</strong> ${note.category}</p>

<p>${note.content}</p>

        <small>${note.date}</small>

        <br><br>

        <button onclick="editNote(${note.id})">
          Szerkesztés
        </button>

        <button onclick="deleteNote(${note.id})">
          Törlés
        </button>
      </div>
    `;
  });
}

function searchNotes() {
  const searchValue =
    document.getElementById("search").value.toLowerCase();

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchValue) ||
    note.content.toLowerCase().includes(searchValue)
  );

  renderFilteredNotes(filteredNotes);
}

function renderFilteredNotes(filteredNotes) {
  const notesDiv = document.getElementById("notes");

  notesDiv.innerHTML = "";

  filteredNotes.forEach((note) => {
    notesDiv.innerHTML += `
      <div class="note">
        <h3>${note.title}</h3>

        <p><strong>Kategória:</strong> ${note.category}</p>

<p>${note.content}</p>

        <small>${note.date}</small>

        <br><br>

        <button onclick="editNote(${note.id})">
          Szerkesztés
        </button>

        <button onclick="deleteNote(${note.id})">
          Törlés
        </button>
      </div>
    `;
  });
}