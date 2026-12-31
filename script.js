let input = document.getElementById("taskInput");

let button = document.getElementById("addBtn");

let list = document.getElementById("taskList");

button.addEventListener("click", function() {

    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    li.innerText = task;

    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    // Delete functionality
    deleteBtn.addEventListener("click", function() {

        li.remove();

    });

    // Add delete button to list item
    li.appendChild(deleteBtn);

    // Add list item to list
    list.appendChild(li);

    // Clear input
    input.value = "";

});