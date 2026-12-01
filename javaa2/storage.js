// storage.js
const STORAGE_KEY = "tasks";

export function loadTasks() {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (!storedTasks) {
        return [];
    }

    try {
        return JSON.parse(storedTasks);
    } catch (error) {
        console.error("Tallennettuja tehtäviä ei voitu lukea.", error);
        return [];
    }
}

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ui.js
export function renderTasks(tasks) {}

// app.js
// yhdistä moduulit
