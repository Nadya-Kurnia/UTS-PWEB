// database
let todos = [];
const form = document.getElementById('todo-form');
const tableBody = document.getElementById('todo-table-body');
const saveBtn = document.getElementById('save-btn');

// motivasi
const motivationQuotes = [
    "Your only limit is your mind.",
    "Creativity takes courage.",
    "Don't stop until you're proud.",
    "Quality is not an act, it is a habit.",
    "Design is thinking made visual.",
    "Simplicity is the ultimate sophistication.",
    "Great things never come from comfort zones."
];

// pilih motivasi acak
function setRandomMotivation() {
    const quoteElement = document.getElementById('motivation-text');
    if (quoteElement) {
        const randomIndex = Math.floor(Math.random() * motivationQuotes.length);
        quoteElement.innerText = `"${motivationQuotes[randomIndex]}"`;
    }
}

// menampilkan data ke tabel
function renderTable() {
    tableBody.innerHTML = '';
    if (todos.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4 small">No activities recorded yet.</td></tr>';
        return;
    }
    todos.forEach((todo, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td class="fw-bold">${todo.name}</td>
                <td class="text-muted">${todo.date}</td>
                <td><input type="checkbox" class="form-check-input"></td>
                <td class="text-center">
                    <button class="btn btn-sm btn-outline-primary border-0 me-1" onclick="editTodo(${index})">
                        <i class="bi bi-pencil-square"></i>
                    </button>
                    <button class="btn btn-sm btn-outline-danger border-0" onclick="deleteTodo(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// tambah, edit
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('activity-name').value;
    const date = document.getElementById('activity-date').value;
    const editIndex = document.getElementById('edit-index').value;
    if (editIndex === "") {
        todos.push({ name, date });
    } else {
        todos[editIndex] = { name, date };
        document.getElementById('edit-index').value = "";
        saveBtn.innerText = "Save Task";
    }
    form.reset();
    renderTable();
});

// hapus
function deleteTodo(index) {
    if (confirm("Remove this activity?")) {
        todos.splice(index, 1);
        renderTable();
    }
}

// edit
function editTodo(index) {
    const todo = todos[index];
    document.getElementById('activity-name').value = todo.name;
    document.getElementById('activity-date').value = todo.date;
    document.getElementById('edit-index').value = index;
    saveBtn.innerText = "Update Task";
    document.getElementById('activity-name').focus();
}

// inisialisasi saat halaman dimuat
window.onload = function() {
    setRandomMotivation();
    renderTable();
};