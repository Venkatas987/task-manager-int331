function addTask() {
    let taskInput = document.getElementById("taskInput");
    let timeInput = document.getElementById("taskTime");

    let taskText = taskInput.value.trim();
    let taskTime = timeInput.value;

    if (taskText === "" || taskTime === "") {
        alert("Please enter task and time");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText + " ⏰ " + taskTime;
    span.onclick = function () {
        li.classList.toggle("completed");
    };

    let delBtn = document.createElement("button");
    delBtn.innerText = "❌";
    delBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(delBtn);
    document.getElementById("taskList").appendChild(li);

    setReminder(taskText, taskTime);

    taskInput.value = "";
    timeInput.value = "";
}

function setReminder(taskText, taskTime) {
    let now = new Date();
    let reminderTime = new Date();

    let parts = taskTime.split(":");
    reminderTime.setHours(parts[0], parts[1], 0);

    let delay = reminderTime - now;

    if (delay > 0) {
        setTimeout(() => {
            alert("⏰ Reminder: " + taskText);
        }, delay);
    }
}

function clearAll() {
    document.getElementById("taskList").innerHTML = "";
}
