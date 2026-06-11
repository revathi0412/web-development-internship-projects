let taskList = document.getElementById("taskList");
let taskInput = document.getElementById("taskInput");
let count = 0;

window.onload = function(){

    let savedTasks = localStorage.getItem("tasks");

    if(savedTasks){
        taskList.innerHTML = savedTasks;

        count = taskList.getElementsByTagName("li").length;

        document.getElementById("count").innerText = count;
    }
};

function addTask(){

    let taskText = taskInput.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML =
    `<span>${taskText}</span>
     <button onclick="completeTask(this)">✔</button>
     <button onclick="deleteTask(this)">❌</button>`;

    taskList.appendChild(li);

    count++;

    document.getElementById("count").innerText = count;

    saveTasks();

    taskInput.value = "";
}

function completeTask(button){

    let task = button.parentElement.querySelector("span");

    task.classList.toggle("completed");

    saveTasks();
}

function deleteTask(button){

    button.parentElement.remove();

    count--;

    document.getElementById("count").innerText = count;

    saveTasks();
}

function clearAll(){

    taskList.innerHTML = "";

    count = 0;

    document.getElementById("count").innerText = count;

    localStorage.removeItem("tasks");
}

function saveTasks(){

    localStorage.setItem(
        "tasks",
        taskList.innerHTML
    );
}