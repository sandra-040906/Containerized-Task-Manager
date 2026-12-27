
function addTask() {

    let input = document.getElementById("taskInput");

    let taskName = input.value;

    if (taskName.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    let taskList = document.getElementById("taskList");

    let li = document.createElement("li");

    li.textContent = taskName;

    li.onclick = function() {
        li.style.textDecoration = "line-through";
    };

    taskList.appendChild(li);

    input.value = "";
}
