const textField = document.getElementById("textField");
const submit = document.getElementById("submit");
const label1 = document.getElementById("label1");
textField.classList.add("visible");

function hide() {
    textField.classList.remove("visible");
    textField.classList.add("hidden");
    label1.textContent = "Show";
    label1.style.backgroundColor = "green";
}
function show() {
    textField.classList.remove("hidden");
    textField.classList.add("visible");
    label1.textContent = "Hide";
    label1.style.backgroundColor = "red";
}
submit.addEventListener("click", ()=> {
    if(submit.checked === true) {
        hide();
    }
    else{
        show();
    }
});