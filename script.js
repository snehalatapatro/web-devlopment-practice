let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("username").value;

    document.getElementById("result").innerText =
        "Welcome " + name;

});