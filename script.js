// Get HTML elements

const taskInput = document.getElementById("taskInput");
const categoryInput = document.getElementById("categoryInput");
const priorityInput = document.getElementById("priorityInput");

const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const emptyMessage = document.getElementById("emptyMessage");

const allButton = document.getElementById("allButton");
const activeButton = document.getElementById("activeButton");
const completedButton = document.getElementById("completedButton");

const clearCompletedButton =
    document.getElementById("clearCompletedButton");

const todayDate = document.getElementById("todayDate");


// Array to store tasks

let tasks = [];


// Current filter

let currentFilter = "all";


// Display today's date

const today = new Date();

todayDate.textContent = today.toDateString();


// Load saved tasks from browser

const savedTasks = localStorage.getItem("myTasks");

if (savedTasks !== null) {

    try {
        tasks = JSON.parse(savedTasks);

        if (!Array.isArray(tasks)) {
            tasks = [];
        }

    } catch (error) {
        tasks = [];
    }

}


// Save tasks in browser

function saveTasks() {

    const taskData = JSON.stringify(tasks);

    localStorage.setItem("myTasks", taskData);

}


// Add a new task

function addTask() {

    const taskName = taskInput.value.trim();

    const taskCategory = categoryInput.value;

    const taskPriority = priorityInput.value;


    // Check if task name is empty

    if (taskName === "") {

        alert("Please enter a task!");

        return;

    }


    // Create a new task object

    const newTask = {

        id: Date.now(),

        name: taskName,

        category: taskCategory,

        priority: taskPriority,

        completed: false

    };


    // Add task to array

    tasks.push(newTask);


    // Save and display tasks

    saveTasks();

    displayTasks();


    // Clear input field

    taskInput.value = "";

    taskInput.focus();

}


// Display tasks on the website

function displayTasks() {

    // Clear previous task list

    taskList.innerHTML = "";


    // Count completed and remaining tasks

    let completedCount = 0;

    let remainingCount = 0;


    // Loop through all tasks

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === true) {

            completedCount++;

        }

        else {

            remainingCount++;

        }

    }


    // Update task summary

    totalTasks.textContent = tasks.length;

    completedTasks.textContent = completedCount;

    remainingTasks.textContent = remainingCount;


    // Calculate progress percentage

    let progress = 0;

    if (tasks.length > 0) {

        progress = Math.round(
            (completedCount / tasks.length) * 100
        );

    }


    progressBar.style.width = progress + "%";

    progressText.textContent = progress + "% completed";


    // Count visible tasks

    let visibleCount = 0;


    // Loop through tasks

    for (let i = 0; i < tasks.length; i++) {

        let showTask = false;


        // Check selected filter

        if (currentFilter === "all") {

            showTask = true;

        }

        else if (currentFilter === "active") {

            if (tasks[i].completed === false) {

                showTask = true;

            }

        }

        else if (currentFilter === "completed") {

            if (tasks[i].completed === true) {

                showTask = true;

            }

        }


        // Display task if it matches filter

        if (showTask === true) {

            visibleCount++;


            // Create list item

            const listItem = document.createElement("li");

            listItem.className = "task-item";


            // Add completed class

            if (tasks[i].completed === true) {

                listItem.classList.add("completed");

            }


            // Create task details section

            const details = document.createElement("div");

            details.className = "task-details";


            // Create checkbox

            const checkbox = document.createElement("input");

            checkbox.type = "checkbox";

            checkbox.className = "task-checkbox";

            checkbox.checked = tasks[i].completed;


            // Create task information section

            const information = document.createElement("div");

            information.className = "task-information";


            // Create task name

            const name = document.createElement("p");

            name.className = "task-name";

            name.textContent = tasks[i].name;


            // Create task category

            const category = document.createElement("p");

            category.className = "task-category";

            category.textContent =
                "Category: " + tasks[i].category;


            // Create task priority

            const priority = document.createElement("p");

            priority.className = "task-priority";

            priority.textContent =
                "Priority: " + tasks[i].priority;

            priority.classList.add(
                tasks[i].priority.toLowerCase()
            );


            // Add information to task section

            information.appendChild(name);

            information.appendChild(category);

            information.appendChild(priority);


            // Add checkbox and information

            details.appendChild(checkbox);

            details.appendChild(information);


            // Create delete button

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";

            deleteButton.className = "delete-button";


            // Store unique task ID

            const taskId = tasks[i].id;


            // Checkbox event

            checkbox.addEventListener("change", function() {

                for (let j = 0; j < tasks.length; j++) {

                    if (tasks[j].id === taskId) {

                        tasks[j].completed = checkbox.checked;

                        break;

                    }

                }

                saveTasks();

                displayTasks();

            });


            // Delete button event

            deleteButton.addEventListener("click", function() {

                for (let j = 0; j < tasks.length; j++) {

                    if (tasks[j].id === taskId) {

                        tasks.splice(j, 1);

                        break;

                    }

                }

                saveTasks();

                displayTasks();

            });


            // Add elements to list item

            listItem.appendChild(details);

            listItem.appendChild(deleteButton);


            // Add task to website

            taskList.appendChild(listItem);

        }

    }


    // Display empty message

    if (visibleCount === 0) {

        emptyMessage.style.display = "block";

    }

    else {

        emptyMessage.style.display = "none";

    }

}


// Show all tasks

allButton.addEventListener("click", function() {

    currentFilter = "all";

    allButton.classList.add("selected");

    activeButton.classList.remove("selected");

    completedButton.classList.remove("selected");

    displayTasks();

});


// Show active tasks

activeButton.addEventListener("click", function() {

    currentFilter = "active";

    allButton.classList.remove("selected");

    activeButton.classList.add("selected");

    completedButton.classList.remove("selected");

    displayTasks();

});


// Show completed tasks

completedButton.addEventListener("click", function() {

    currentFilter = "completed";

    allButton.classList.remove("selected");

    activeButton.classList.remove("selected");

    completedButton.classList.add("selected");

    displayTasks();

});


// Add task button event

addTaskButton.addEventListener("click", function() {

    addTask();

});


// Allow Enter key to add task

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});


// Clear completed tasks

clearCompletedButton.addEventListener("click", function() {

    const confirmDelete = confirm(
        "Are you sure you want to delete all completed tasks?"
    );


    if (confirmDelete === true) {

        let newTasks = [];


        // Keep only active tasks

        for (let i = 0; i < tasks.length; i++) {

            if (tasks[i].completed === false) {

                newTasks.push(tasks[i]);

            }

        }


        tasks = newTasks;


        // Save and update website

        saveTasks();

        displayTasks();

    }

});


// Display tasks when website opens

displayTasks();
