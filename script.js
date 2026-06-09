function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");
    let taskTime = document.getElementById("taskTime");

    if(taskInput.value === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    taskInfo.innerHTML =
        "<strong>" + taskInput.value + "</strong><br>" +
        "Date: " + taskDate.value + "<br>" +
        "Time: " + taskTime.value;

    let actions = document.createElement("div");
    actions.className = "actions";

    let completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";

    completeBtn.onclick = function(){
        taskInfo.classList.toggle("completed");
    };

    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.onclick = function(){
        let newTask = prompt("Edit Task", taskInput.value);
        if(newTask){
            taskInfo.innerHTML =
            "<strong>" + newTask + "</strong><br>" +
            "Date: " + taskDate.value + "<br>" +
            "Time: " + taskTime.value;
        }
    };

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.onclick = function(){
        li.remove();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(actions);

    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
    taskTime.value = "";
}