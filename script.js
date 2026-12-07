
// Store all tasks in an array
let tasks = [];
let currentFilter = "all";

// Get elements from the HTML page
const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");
const addTaskButton = document.getElementById("addTaskButton");

const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const allButton = document.getElementById("allButton");
const activeButton = document.getElementById("activeButton");
const completedButton = document.getElementById("completedButton");

const clearCompletedButton = document.getElementById("clearCompletedButton");
const todayDate = document.getElementById("todayDate");


// Display today's date
const today = new Date();

todayDate.textContent = today.toLocaleDateString("en-CA", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});


// Load saved tasks from Local Storage
function loadTasks() {
    const savedTasks = localStorage.getItem("myTasks");

    if (savedTasks !== null) {
        try {
            const loadedTasks = JSON.parse(savedTasks);

            if (Array.isArray(loadedTasks)) {
                tasks = loadedTasks;
            }
        } catch (error) {
            tasks = [];
        }
    }
}


// Save tasks to Local Storage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


// Add a new task
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task.");
        taskInput.focus();
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskName,
        category: categoryInput.value,
        priority: priorityInput.value,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    categoryInput.value = "Personal";
    priorityInput.value = "Medium";

    taskInput.focus();
}


// Display tasks on the page
function displayTasks() {
    taskList.innerHTML = "";

    let visibleTasks = [];

    // Choose tasks based on the selected filter
    for (let i = 0; i < tasks.length; i++) {
        if (currentFilter === "all") {
            visibleTasks.push(tasks[i]);
        } else if (currentFilter === "active" && !tasks[i].completed) {
            visibleTasks.push(tasks[i]);
        } else if (currentFilter === "completed" && tasks[i].completed) {
            visibleTasks.push(tasks[i]);
        }
    }

    // Create an HTML element for each visible task
    for (let i = 0; i < visibleTasks.length; i++) {
        const task = visibleTasks[i];

        const taskItem = document.createElement("li");
        taskItem.className = "task-item";

        const taskDetails = document.createElement("div");
        taskDetails.className = "task-details";

        const taskCheckbox = document.createElement("input");
        taskCheckbox.type = "checkbox";
        taskCheckbox.className = "task-checkbox";
        taskCheckbox.checked = task.completed;

        taskCheckbox.addEventListener("change", function () {
            toggleTask(task.id);
        });

        const taskInformation = document.createElement("div");
        taskInformation.className = "task-information";

        const taskNameElement = document.createElement("span");
        taskNameElement.className = "task-name";
        taskNameElement.textContent = task.name;

        if (task.completed) {
            taskNameElement.classList.add("completed");
        }

        const taskCategory = document.createElement("span");
        taskCategory.className = "task-category";
        taskCategory.textContent = task.category;

        const taskPriority = document.createElement("span");
        taskPriority.className = "task-priority";
        taskPriority.textContent = task.priority;

        taskPriority.classList.add(task.priority.toLowerCase());

        taskInformation.appendChild(taskNameElement);
        taskInformation.appendChild(taskCategory);
        taskInformation.appendChild(taskPriority);

        taskDetails.appendChild(taskCheckbox);
        taskDetails.appendChild(taskInformation);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-button";
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function () {
            deleteTask(task.id);
        });

        taskItem.appendChild(taskDetails);
        taskItem.appendChild(deleteButton);

        taskList.appendChild(taskItem);
    }

    // Show a message when there are no visible tasks
    if (visibleTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    updateSummary();
}


// Mark a task as completed or active
function toggleTask(taskId) {
    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id === taskId) {
            tasks[i].completed = !tasks[i].completed;
            break;
        }
    }

    saveTasks();
    displayTasks();
}


// Delete a task
function deleteTask(taskId) {
    const updatedTasks = [];

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].id !== taskId) {
            updatedTasks.push(tasks[i]);
        }
    }

    tasks = updatedTasks;

    saveTasks();
    displayTasks();
}


// Update task numbers and progress
function updateSummary() {
    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completedCount++;
        }
    }

    const totalCount = tasks.length;
    const remainingCount = totalCount - completedCount;

    totalTasks.textContent = totalCount;
    completedTasks.textContent = completedCount;
    remainingTasks.textContent = remainingCount;

    let progress = 0;

    if (totalCount > 0) {
        progress = Math.round((completedCount / totalCount) * 100);
    }

    progressBar.style.width = progress + "%";
    progressText.textContent = progress + "% completed";
}


// Change the task filter
function changeFilter(filter) {
    currentFilter = filter;

    allButton.classList.remove("selected");
    activeButton.classList.remove("selected");
    completedButton.classList.remove("selected");

    if (filter === "all") {
        allButton.classList.add("selected");
    } else if (filter === "active") {
        activeButton.classList.add("selected");
    } else if (filter === "completed") {
        completedButton.classList.add("selected");
    }

    displayTasks();
}


// Remove all completed tasks
function clearCompletedTasks() {
    const activeTasks = [];

    for (let i = 0; i < tasks.length; i++) {
        if (!tasks[i].completed) {
            activeTasks.push(tasks[i]);
        }
    }

    tasks = activeTasks;

    saveTasks();
    displayTasks();
}


// Button event listeners
addTaskButton.addEventListener("click", addTask);

allButton.addEventListener("click", function () {
    changeFilter("all");
});

activeButton.addEventListener("click", function () {
    changeFilter("active");
});

completedButton.addEventListener("click", function () {
    changeFilter("completed");
});

clearCompletedButton.addEventListener("click", clearCompletedTasks);


// Allow users to add a task by pressing Enter
taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});


// Load saved tasks and display them when the page opens
loadTasks();
displayTasks();
