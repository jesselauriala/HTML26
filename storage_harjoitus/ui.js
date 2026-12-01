export function renderTasks(tasks) {
    const taskList = document.querySelector("#taskList");
    taskList.innerHTML = "";

    tasks.forEach(function (task, index) {
        const listItem = document.createElement("li");
        listItem.textContent = task;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Poista";
        removeButton.dataset.index = index;

        listItem.appendChild(removeButton);
        taskList.appendChild(listItem);
    });
}