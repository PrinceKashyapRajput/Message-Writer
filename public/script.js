let input = document.querySelector("#input");
const submit = document.querySelector(".submit");
let output = document.querySelector(".textfield");

submit.addEventListener("click", () => {
    if (input.value.trim() === "") {
        alert("Message is empty.");
        output.textContent = "";
    } else {
        output.textContent = input.value;
        input.value = "";
    }
});

input.addEventListener("click", () => {
        output.textContent = "";
});
