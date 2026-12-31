let heading = document.getElementById("heading");

document.getElementById("addBtn").addEventListener("click", function() {

    heading.classList.add("highlight");

});

document.getElementById("removeBtn").addEventListener("click", function() {

    heading.classList.remove("highlight");

});

document.getElementById("toggleBtn").addEventListener("click", function() {

    heading.classList.toggle("highlight");

});