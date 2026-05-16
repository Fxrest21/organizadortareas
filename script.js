let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

function updateStats() {

    document.getElementById("totalTasks")
        .innerText = tasks.length;

    const completed =
        tasks.filter(task => task.completed).length;

    document.getElementById("completedTasks")
        .innerText = completed;

    document.getElementById("pendingTasks")
        .innerText = tasks.length - completed;

}

function renderTasks() {

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        let priorityClass = "";

        if (task.priority === "Alta") {

            priorityClass = "priority-high";

        } else if (task.priority === "Media") {

            priorityClass = "priority-medium";

        } else {

            priorityClass = "priority-low";

        }

        const li =
            document.createElement("li");

        li.className =
            "list-group-item d-flex justify-content-between align-items-center";

        li.innerHTML = `

            <div class="task-info">

                <span class="${task.completed ? 'completed' : ''}">

                    <strong>${task.text}</strong>

                </span>

                <small>
                    Fecha: ${task.date || 'No definida'}
                </small>

                <small class="${priorityClass}">
                    Prioridad: ${task.priority}
                </small>

            </div>

            <div class="task-buttons">

                <button
                    class="btn btn-success btn-sm"
                    onclick="toggleTask(${index})">

                    <i class="fa-solid fa-check"></i>

                </button>

                <button
                    class="btn btn-warning btn-sm"
                    onclick="editTask(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    onclick="deleteTask(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

    updateStats();

}

function addTask() {

    const taskInput =
        document.getElementById("taskInput");

    const dateInput =
        document.getElementById("dateInput");

    const priorityInput =
        document.getElementById("priorityInput");

    const text =
        taskInput.value.trim();

    if (text === "") {

        alert("Ingrese una tarea");

        return;

    }

    tasks.push({

        text: text,

        date: dateInput.value,

        priority: priorityInput.value,

        completed: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

    dateInput.value = "";

}

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();

    renderTasks();

}

function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    saveTasks();

    renderTasks();

}

function editTask(index) {

    const newTask =
        prompt(
            "Editar tarea:",
            tasks[index].text
        );

    if (
        newTask !== null &&
        newTask.trim() !== ""
    ) {

        tasks[index].text =
            newTask.trim();

        saveTasks();

        renderTasks();

    }

}

renderTasks();