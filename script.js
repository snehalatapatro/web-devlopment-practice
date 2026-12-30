let input = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    li.innerText = task;

    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    // Delete task
    deleteBtn.addEventListener("click", function() {

        li.remove();

    });

    // Add delete button to list item
    li.appendChild(deleteBtn);

    // Add task to webpage
    taskList.appendChild(li);

    // Clear input
    input.value = "";

});