let count = 0;

let display = document.getElementById("count");

document.getElementById("increase").addEventListener("click", function() {

    count++;

    display.innerText = count;

});

document.getElementById("decrease").addEventListener("click", function() {

    count--;

    display.innerText = count;

});

document.getElementById("reset").addEventListener("click", function() {

    count = 0;

    display.innerText = count;

});