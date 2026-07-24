// ==============================
// Source of Truth
// ==============================

let tasks = [];

// ==============================
// Render Function
// ==============================

function render() {

    const taskList = document.getElementById("taskList");
    const counter = document.getElementById("counter");

    taskList.innerHTML = "";

    const remaining = tasks.filter(task => !task.completed).length;

    counter.textContent = `Remaining Tasks: ${remaining}`;

    tasks.forEach(task => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="buttons">

                <button onclick="toggleTask(${task.id})">

                    ${task.completed ? "Undo" : "Done"}

                </button>

                <button onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>
        `;

        taskList.appendChild(li);

    });

}

// ==============================
// Add Task
// ==============================

function addTask(){

    const input=document.getElementById("taskInput");

    const text=input.value.trim();

    if(text===""){
        alert("Please enter a task.");
        return;
    }

    tasks.push({

        id:Date.now(),

        text:text,

        completed:false

    });

    input.value="";

    render();

}

// ==============================
// Toggle Task
// ==============================

function toggleTask(id){

    tasks=tasks.map(task=>{

        if(task.id===id){

            return{

                ...task,

                completed:!task.completed

            };

        }

        return task;

    });

    render();

}

// ==============================
// Delete Task
// ==============================

function deleteTask(id){

    tasks=tasks.filter(task=>task.id!==id);

    render();

}

// ==============================
// Event Listener
// ==============================

document.getElementById("addBtn").addEventListener("click",addTask);

render();