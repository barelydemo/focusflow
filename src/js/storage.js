export function saveTasks(tasks){
    localStorage.setItem("focusflowTasks", JSON.stringify(tasks));
}

export function loadTasks(){
    const savedTasks = localStorage.getItem("focusflowTasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
}

