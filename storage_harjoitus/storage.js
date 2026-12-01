const STORAGE_KEY = "tasks";

export function loadTasks() {
    const tasks = localStorage.getItem(STORAGE_KEY);

    if (!tasks) {
        return [];
    }

    try {
        return JSON.parse(tasks);
    } catch (error) {
        console.error("Tallennettu tehtävädata on virheellistä.", error);
        return [];
    }
}

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}





