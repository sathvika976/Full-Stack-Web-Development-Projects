
// Get HTML elements
let tasks = load();

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");
const clearButton = document.getElementById("clear");

let currentFilter = "all";

// Load tasks from LocalStorage
function load() {
    try {
        const data = JSON.parse(localStorage.getItem("tasks"));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

// Save tasks to LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.dataset.id = task.id;
        li.className = task.done ? "done" : "";

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.className = "toggle";
        toggle.dataset.action = "toggle";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.className = "delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.append(li);
    });

    // Update remaining task count
    const remaining = tasks.filter(task => !task.done).length;

    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete and Delete tasks
list.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    if (!action) return;

    const li = event.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(task => {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
document.querySelectorAll(".filter").forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = this.dataset.filter;

        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        render();
    });
});

// Clear completed tasks
clearButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.done);

    save();
    render();
});

// Display saved tasks when page loads
render();
