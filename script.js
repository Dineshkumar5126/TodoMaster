class Task {

    constructor(id, title, category, priority, dueDate, completed = false) {

        this.id = id;
        this.title = title;
        this.category = category;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = completed;
    }
}

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let filterType = "all";

render();

function addTask() {

    const title = document.getElementById("title").value.trim();
    const category = document.getElementById("category").value;
    const priority = document.getElementById("priority").value;
    const dueDate = document.getElementById("dueDate").value;

    if (!title)
        return alert("Please Enter Task");

    const task = new Task(
        Date.now(),
        title,
        category,
        priority,
        dueDate
    );

    tasks.push(task);

    saveTasks();

    clearInputs();

    render();
}

function render() {

    const list = document.getElementById("list");

    let filtered = getFilteredTasks();

    list.innerHTML = "";

    filtered.forEach(task => {

        const div = document.createElement("div");

        div.className = `
            task
            ${task.priority.toLowerCase()}
            ${task.completed ? 'completed' : ''}
        `;

        div.innerHTML = `
            <h3>${task.title}</h3>

            <p><strong>Category:</strong> ${task.category}</p>

            <p><strong>Priority:</strong> ${task.priority}</p>

            <p><strong>Due Date:</strong> ${task.dueDate}</p>

            <button class="complete-btn"
                onclick="toggleTask(${task.id})">

                ${task.completed ? 'Undo' : 'Complete'}

            </button>

            <button class="edit-btn"
                onclick="editTask(${task.id})">

                Edit

            </button>

            <button class="delete-btn"
                onclick="deleteTask(${task.id})">

                Delete

            </button>
        `;

        list.appendChild(div);
    });

    updateStats();

    updateProgress();
}

function toggleTask(id) {

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();

    render();
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    render();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const newTitle = prompt("Edit Task", task.title);

    if (newTitle) {

        task.title = newTitle;

        saveTasks();

        render();
    }
}

function clearAll() {

    if (confirm("Delete all tasks?")) {

        tasks = [];

        saveTasks();

        render();
    }
}

function setFilter(type) {

    filterType = type;

    render();
}

function getFilteredTasks() {

    if (filterType === "active")
        return tasks.filter(t => !t.completed);

    if (filterType === "completed")
        return tasks.filter(t => t.completed);

    return tasks;
}

function searchTask() {

    const value = document
        .getElementById("search")
        .value
        .toLowerCase();

    const taskElements = document.querySelectorAll(".task");

    taskElements.forEach(task => {

        const text = task.innerText.toLowerCase();

        task.style.display =
            text.includes(value)
                ? "block"
                : "none";
    });
}

function updateStats() {

    document.getElementById("totalTasks").innerText =
        tasks.length;

    document.getElementById("completedTasks").innerText =
        tasks.filter(t => t.completed).length;

    document.getElementById("pendingTasks").innerText =
        tasks.filter(t => !t.completed).length;
}

function updateProgress() {

    const completed =
        tasks.filter(t => t.completed).length;

    const total = tasks.length;

    const percent =
        total === 0
            ? 0
            : (completed / total) * 100;

    document.getElementById("progressBar").style.width =
        percent + "%";
}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function clearInputs() {

    document.getElementById("title").value = "";
    document.getElementById("dueDate").value = "";
}

document.getElementById("themeBtn")
    .addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");
    });