const today = new Date();
const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const dayName = days[today.getDay()];
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");
const year = today.getFullYear();
const date = `${month}/${day}/${year}`;
let editingNote = null;

let title = document.getElementById("noteTitle");
let text = document.getElementById("noteText");
let notesData = [];


function createNewNote() {
    document.getElementById("newNote").style.display = "block";
    document.getElementById("createNote").style.opacity = "0"
}

function closeNewNote() {
    document.getElementById("newNote").style.display = "none";
    document.getElementById("createNote").style.opacity = "1";
    title.value = '';
    text.value = '';
}


function saveNote() {
    if (title.value.length === 0 && text.value.length === 0) {
        alert("Please write the note!");
        return;
    }

    if (!title.value) {
        title.value = "Untitled";
    }


    if (editingNote) {
        const id = editingNote.dataset.id;
        editingNote.querySelector(".title").value = title.value;
        editingNote.querySelector(".text").value = text.value;

        // update localStorage data
        const note = notesData.find(n => n.id === id);
        note.title = title.value;
        note.text = text.value;

        saveToLocalStorage();

        editingNote = null;
        closeNewNote();
        title.value = '';
        text.value = '';
        return;
    }

    createNote();

    title.value = '';
    text.value = '';


    closeNewNote();
    checkEmptyNotes();

}

function createNote() {
    const note = {
        id: crypto.randomUUID(),
        title: title.value,
        text: text.value,
        day: dayName,
        date: date
    };

    // save data to localStorage
    notesData.push(note);
    saveToLocalStorage();
    renderNote(note);
}




function renderNote(note) {
    document.querySelector(".notes").innerHTML += `<div class="note" data-id="${note.id}">
                <textarea readonly rows="2" cols="20" class='title' name="title" placeholder='Title...'
                    >${note.title}</textarea>
                <textarea readonly rows='15' cols='20'class="text" name="text" placeholder='Type to add a note...' >${note.text}</textarea>
                <div class="footer">
                    <div class="date">
                        <span>${note.day}</span>
                        <span>${note.date}</span>
                    </div>
                    <div class="note-icons">
                        <i onclick="editNote('${note.id}')" class="ri-pencil-ai-fill"></i>
                        <i onclick="deleteNote('${note.id}')" class="ri-delete-bin-3-fill"></i>
                    </div>
                </div>
            </div>`
}

document.getElementById("day").textContent = dayName;
document.getElementById("date").textContent = date;

function deleteNote(id) {
    const note = document.querySelector(`.note[data-id="${id}"]`);
    if (note) {
        note.remove();
    }

     // delete data from localStorage 
    notesData = notesData.filter(note => note.id !== id);
    saveToLocalStorage();
    checkEmptyNotes()
}

function editNote(id) {
   createNewNote()

    editingNote = document.querySelector(`.note[data-id="${id}"]`);
    let noteTitle = editingNote.querySelector(".title");
    let noteText = editingNote.querySelector(".text");

    document.getElementById("noteTitle").value = noteTitle.value;
    document.getElementById("noteText").value = noteText.value;
}


function searchNote(input) {
    let searchText = input.value.toLowerCase();
    let notes = document.querySelectorAll(".note");
    let emptyMessage = document.getElementById("emptyMessage");
    let visibleCount = 0;

    notes.forEach(note => {
        let title = note.querySelector(".title").value.toLowerCase();
        let text = note.querySelector(".text").value.toLowerCase();

        if (title.includes(searchText) || text.includes(searchText)) {
            note.style.display = "block";
            visibleCount++;
        } else {
            note.style.display = "none"
        }
    })

    if (notes.length > 0 && visibleCount === 0) {
        emptyMessage.style.display = "block";
        emptyMessage.innerText = "🔍 No matching notes found";
    } else {
        emptyMessage.style.display = "none";
    }

}


function checkEmptyNotes() {
    const notes = document.querySelectorAll(".note");
    const emptyMessage = document.getElementById("emptyMessage");

    if (notes.length === 0) {
        emptyMessage.style.display = "block";
        emptyMessage.innerText = "📝 No notes yet. Create your first note!";
    } else {
        emptyMessage.style.display = "none";
    }

}

checkEmptyNotes();


function saveToLocalStorage() {
    localStorage.setItem("notes", JSON.stringify(notesData))
}

function loadNotes() {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes) {
        notesData = JSON.parse(savedNotes);

        notesData.forEach(note => {
            renderNote(note);
        });
    }

    checkEmptyNotes();
}

document.addEventListener("DOMContentLoaded", loadNotes);






