
// ========== DIGITAL CLOCK ==========

const clock = document.getElementById("clock");

function updateClock() {
    const currentDate = new Date();

    const hours = String(currentDate.getHours()).padStart(2, "0");
    const minutes = String(currentDate.getMinutes()).padStart(2, "0");
    const seconds = String(currentDate.getSeconds()).padStart(2, "0");

    clock.textContent = `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);
updateClock();


// ========== TASK MANAGER ==========

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// Display tasks on the page
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function (task) {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.title;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.dataset.action = "complete";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";

        li.append(span, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });
}


// Add new task
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});


// Event Delegation: Complete and Delete
taskList.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) return;

    const li = button.closest("li");
    const taskId = Number(li.dataset.id);

    const action = button.dataset.action;

    if (action === "complete") {
        const task = tasks.find(function (task) {
            return task.id === taskId;
        });

        if (task) {
            task.completed = !task.completed;
        }
    }

    if (action === "delete") {
        tasks = tasks.filter(function (task) {
            return task.id !== taskId;
        });
    }

    saveTasks();
    renderTasks();
});


// Display saved tasks when page loads
renderTasks();
