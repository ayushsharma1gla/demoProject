/*

const todo_input = document.getElementById("todo-input");
const buttion = document.getElementById('buttion');
const list = document.getElementById('todo-List');

let task =[]
buttion.addEventListener('click' ,() =>{
    const taskText= todo_input.value.trim()
    if(taskText === "") {
        alert("Add new task.");
        return;
    }

    const  newTask ={
        id: Date.now(),
        task: taskText,
        completed: false, 
    };

    task.push(newTask);
    saveTask();
    todo_input.value = "";
    console.log(task);
    
});
function renderTask(task) {
    const li= document.createElement('li')
    li.setAttribute("data-id" ,task.id);
    li.innerHTML=`
    <span>${task.text}</span>
    <button>delete</button>
    `;
    list.appendChild;
}

function saveTask(){
    localStorage.setItem('task',JSON.stringify(task))
}
*/

const todoInput = document.getElementById("todo-input");
const addButton = document.getElementById("buttion");
const list = document.getElementById("todo-List");
const filterOption = document.getElementById("filter-todos"); // Added filter select

let tasks = [];

// Load tasks from localStorage on page load
window.addEventListener("DOMContentLoaded", () => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
        tasks = JSON.parse(saved);
        renderTasks();
    }
});

addButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") {
        alert("Add new task.");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    todoInput.value = "";
});

// Event delegation for delete and complete
list.addEventListener("click", (e) => {
    const item = e.target;

    if (item.tagName === "BUTTON") {
        const li = item.closest("li");
        const id = Number(li.getAttribute("data-id"));
        tasks = tasks.filter((task) => task.id !== id);
        saveTasks();
        renderTasks();
    }
    if (item.classList.contains("complete-btn")) {
        const li = item.closest("li");
        const id = Number(li.getAttribute("data-id"));
        const task = tasks.find((task) => task.id === id);
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }
});

//Filter Tasks
filterOption.addEventListener("change", function () {
    renderTasks();
});

function renderTasks() {
    list.innerHTML = "";
    let filteredTasks = [...tasks];

    const filterValue = filterOption.value;
    if (filterValue !== "all") {
        filteredTasks = tasks.filter((task) => {
            if (filterValue === "completed") {
                return task.completed;
            } else if (filterValue === "incomplete") {
                return !task.completed;
            }
        });
    }

    filteredTasks.forEach((task) => {
        const li = document.createElement("li");
        li.setAttribute("data-id", task.id);
        li.classList.add("todo-item");

        const completedClass = task.completed ? "completed" : "";
        li.innerHTML = `
            <span class="${completedClass}">${task.text}</span>
            <div>
                <button class="complete-btn">${task.completed ? "Undo" : "Complete"}</button>
                <button>delete</button>
            </div>
        `;
        list.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}