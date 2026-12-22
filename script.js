const message = document.getElementById("message");
const counter = document.getElementById("character-count");

message.oninput = function () {
    counter.textContent = message.value.length + " / 500 characters";
};