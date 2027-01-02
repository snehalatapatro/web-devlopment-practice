let nameInput = document.getElementById("name");

nameInput.addEventListener("input", function() {

    document.getElementById("output").innerText =
        "Hello " + nameInput.value;

});