import { loadTasks, saveTasks } from "./storage.js";
import { renderTasks } from "./ui.js";

const taskInput = document.querySelector("#taskInput");
const addTaskButton = document.querySelector("#addTask");
const taskList = document.querySelector("#taskList");

let tasks = loadTasks();
renderTasks(tasks);

addTaskButton.addEventListener("click", function () {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    tasks.push(taskText);
    renderTasks(tasks);
    saveTasks(tasks);
    taskInput.value = "";
    taskInput.focus();
});

taskList.addEventListener("click", function (event) {
    if (!event.target.matches("button")) {
        return;
    }

    const index = Number(event.target.dataset.index);
    tasks.splice(index, 1);
    renderTasks(tasks);
    saveTasks(tasks);
});