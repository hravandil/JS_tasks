const textInput = document.getElementById("textInput");
const textInput2 = document.getElementById("textInput2");
const submit = document.getElementById("submit");
const resultOutput = document.getElementById("resultOutput");
function randomise() {
    resultOutput.textContent = "";
    const num1 = Number(textInput.value);
    const num2 = Number(textInput2.value);
    const random = Math.random(num2);
    const randomResult = Math.round((random*(num2)));
    if(num1<num2) {
        resultOutput.textContent = randomResult;
    } 
    else{
        resultOutput.textContent = "Некорректные данные!"
    }
    if(randomResult>num2/2) {
        resultOutput.style.color = "red";    
    }
    else {
        resultOutput.style.color = "green";
    }
}
function increment() {
    const iterationAmount = document.getElementById("iterations");
    iterationAmount.value = Number(iterationAmount.value)+1;
}

submit.addEventListener("click", randomise);
submit.addEventListener("click", increment);
