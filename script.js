const input = document.querySelector("#myinput");
const button = document.querySelector("#btn");
const ul = document.querySelector("ul");

// Load tasks from localStorage or empty array
let tasks = JSON.parse(localStorage.getItem("task")) || [];

// Show tasks on page load
showTasks();

function addbtn() {
    const task = input.value.trim();
    if (task === "") return;
    
    tasks.push(task);
    input.value = "";
    saveTasks();
    showTasks();
}

button.addEventListener("click", (e) => {
    e.preventDefault();
    addbtn();
});

function saveTasks() {
    localStorage.setItem("task", JSON.stringify(tasks));
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    showTasks();
}

function showTasks() {
    ul.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const delbtn = document.createElement("button");
        delbtn.textContent = "Delete";
        delbtn.onclick = () => deleteTask(index);

        li.appendChild(delbtn);
        ul.appendChild(li);
    });
}
