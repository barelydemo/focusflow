import { saveTasks, loadTasks } from "./storage.js";

const taskInput = document.querySelector("#taskInput");
const addTaskBtn = document.querySelector("#addTaskBtn");
const taskList = document.querySelector("#taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = loadTasks();
let currentFilter = "all";

// add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(task);
    saveTasks(tasks);
    renderTasks();

    taskInput.value = "";
}

// render tasks
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function (task) {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(function (task) {
        const taskElement = document.createElement("div");
        const checkbox = document.createElement("input");
        const taskText = document.createElement("span");
        const deleteBtn = document.createElement("button");

        taskElement.classList.add("task-item");

        taskText.textContent = task.text;

        deleteBtn.textContent = "Delete";

        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        if (task.completed) {
            taskText.classList.add("completed");
        }

        // complete task
        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            saveTasks(tasks);
            renderTasks();
        });

        // delete task
        deleteBtn.addEventListener("click", function () {
            tasks = tasks.filter(function (item) {
                return item.id !== task.id;
            });
            saveTasks(tasks);
            renderTasks();
        });

        taskElement.append(checkbox, taskText, deleteBtn);
        taskList.appendChild(taskElement);
    });

}

// filter tasks
filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// add button event
addTaskBtn.addEventListener("click", addTask);

renderTasks();
